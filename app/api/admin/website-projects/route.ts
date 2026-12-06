import { NextResponse } from "next/server";
import { audit, requireServerUser } from "@/lib/server/auth";
import { query, withTransaction } from "@/lib/server/db";
import { archiveSeeds } from "@/lib/data/websiteProjectSeeds";
import { getAdminWebsiteProject, listAdminWebsiteProjects } from "@/lib/server/websiteProjects";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fields = "id,slug,title,location,year,category,description,image_url,gallery,translations,content_sections,published,created_at,updated_at";
const text = (value: unknown, limit: number) => typeof value === "string" ? value.trim().slice(0, limit) : "";
const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100);

function images(value: unknown, limit = 100) {
  const list = Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  return list
    .map((item) => item.trim())
    .filter((item) => /^https?:\/\//.test(item) || item.startsWith("/") || /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(item))
    .filter((item) => item.length <= 5_500_000)
    .slice(0, limit);
}

function object(value: unknown) {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function projectTranslation(value: unknown) {
  const source = object(value);
  return {
    title: text(source.title, 160),
    location: text(source.location, 160),
    category: text(source.category, 80),
    description: text(source.description, 12_000),
  };
}

function localizedText(value: unknown, bodyCopy = false) {
  const source = object(value);
  const limit = bodyCopy ? 12_000 : 160;
  return { en: text(source.en, limit), ar: text(source.ar, limit), it: text(source.it, limit) };
}

function contentSections(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 30).map((item, index) => {
    const source = object(item);
    const suppliedId = text(source.id, 80).replace(/[^a-zA-Z0-9_-]/g, "");
    return {
      id: suppliedId || `section-${index + 1}-${crypto.randomUUID().slice(0, 6)}`,
      eyebrow: localizedText(source.eyebrow), title: localizedText(source.title), body: localizedText(source.body, true),
      hero_statement: localizedText(source.hero_statement, true),
      layout: ["gallery", "drawings", "full_bleed"].includes(text(source.layout, 30)) ? text(source.layout, 30) : "editorial",
      is_visible: source.is_visible !== false,
      images: (Array.isArray(source.images) ? source.images : []).slice(0, 20).flatMap((image, imageIndex) => {
        const legacy = typeof image === "string" ? { image_url: image } : object(image);
        const imageUrl = images([legacy.image_url], 1)[0];
        return imageUrl ? [{ id: text(legacy.id, 100) || `image-${index + 1}-${imageIndex + 1}-${crypto.randomUUID().slice(0, 6)}`, image_url: imageUrl, caption: localizedText(legacy.caption, true), alt_text: localizedText(legacy.alt_text), layout: ["landscape", "portrait", "drawing", "full_bleed"].includes(text(legacy.layout, 30)) ? text(legacy.layout, 30) : "auto" }] : [];
      }),
    };
  });
}

function isPublicProxy(value: string) {
  return value.startsWith("/api/public/website-projects/");
}

function legacySections(sections: ReturnType<typeof contentSections>) {
  return sections.map((section) => ({ id: section.id, eyebrow: section.eyebrow, title: section.title, body: section.body, hero_statement: section.hero_statement, is_visible: section.is_visible, layout: section.layout, images: section.images.map((image) => image.image_url) }));
}

async function replaceSections(client: Parameters<Parameters<typeof withTransaction>[0]>[0], projectId: string, sections: ReturnType<typeof contentSections>) {
    await client.query("DELETE FROM website_project_sections WHERE project_id=$1", [projectId]);
    for (const [sectionOrder, section] of sections.entries()) {
      await client.query(`INSERT INTO website_project_sections(id,project_id,eyebrow,title,description,hero_statement,layout,display_order,is_visible) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)`, [section.id, projectId, JSON.stringify(section.eyebrow), JSON.stringify(section.title), JSON.stringify(section.body), JSON.stringify(section.hero_statement), section.layout, sectionOrder, section.is_visible]);
      for (const [imageOrder, image] of section.images.entries()) await client.query(`INSERT INTO website_project_section_images(id,section_id,image_url,caption,alt_text,layout,display_order) VALUES($1,$2,$3,$4,$5,$6,$7)`, [image.id, section.id, image.image_url, JSON.stringify(image.caption), JSON.stringify(image.alt_text), image.layout, imageOrder]);
    }
}

function body(value: Record<string, unknown>) {
  const title = text(value.title, 160);
  const slug = slugify(text(value.slug, 120) || title);
  const imageUrl = images([value.image_url], 1)[0] || "";
  const translated = object(value.translations);
  return {
    title,
    slug,
    location: text(value.location, 160),
    year: text(value.year, 80),
    category: text(value.category, 80) || "Architecture",
    description: text(value.description, 12_000),
    imageUrl,
    gallery: images(value.gallery),
    translations: { ar: projectTranslation(translated.ar), it: projectTranslation(translated.it), _cms: { managed:true, featured:object(value.cms).featured===true, services: Array.isArray(object(value.cms).services) ? (object(value.cms).services as unknown[]).filter(s=>typeof s==="string"&&["architecture-interiors","branding-creative-direction","visualization-communication","digital-experiences"].includes(s)) : [], card_title:localizedText(object(value.cms).card_title), heritage:localizedText(object(value.cms).heritage), facts:localizedText(object(value.cms).facts,true) } },
    sections: contentSections(value.content_sections),
    published: Boolean(value.published),
  };
}

function errorResponse(error: unknown) {
  const message = error instanceof Error ? error.message : "";
  if (message === "SLUG_LOCKED") return NextResponse.json({error:"Existing project URLs are kept stable. Create a new record for a different URL."},{status:400});
  if (message === "IMAGE_PROXY") return NextResponse.json({error:"An existing image could not be recovered. No changes were saved."},{status:400});
  if (message === "UNAUTHENTICATED") return NextResponse.json({ error: "Sign in as the Owner to manage website content." }, { status: 401 });
  if (message === "FORBIDDEN") return NextResponse.json({ error: "Only the Owner can manage public website content." }, { status: 403 });
  if ((error as { code?: string })?.code === "23505") return NextResponse.json({ error: "That public URL is already in use." }, { status: 409 });
  console.error("Website CMS error", error);
  return NextResponse.json({ error: "Website content operation failed." }, { status: 500 });
}

export async function GET() {
  try {
    await requireServerUser(["Owner"]);
    return NextResponse.json({ projects: await listAdminWebsiteProjects() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireServerUser(["Owner"]);
    const value = body(await request.json());
    if (!value.title || !value.slug || !value.imageUrl) return NextResponse.json({ error: "Title, public URL and cover image are required." }, { status: 400 });
    if (archiveSeeds.some(p=>p.slug===value.slug)) return NextResponse.json({error:"This archive project already exists. Select it in the project list."},{status:409});
    const id = `WEB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    await withTransaction(async client => {
    await client.query(
      `INSERT INTO website_projects(id,slug,title,location,year,category,description,image_url,gallery,translations,content_sections,published)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING ${fields}`,
      [id, value.slug, value.title, value.location, value.year, value.category, value.description, value.imageUrl, JSON.stringify(value.gallery), JSON.stringify(value.translations), JSON.stringify(legacySections(value.sections)), value.published],
    );
    await replaceSections(client,id,value.sections);
    });
    await audit("website_project.created", "WebsiteProject", id, { actor: user.id, slug: value.slug });
    return NextResponse.json({ project: await getAdminWebsiteProject(id) }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await requireServerUser(["Owner"]);
    const raw = await request.json() as Record<string, unknown>;
    const id = text(raw.id, 100);
    const value = body(raw);
    if (Array.isArray(raw.gallery) && raw.gallery.length > 100) return NextResponse.json({error:"Maximum 100 gallery images."},{status:400});
    if (!id || !value.title || !value.slug || !value.imageUrl) return NextResponse.json({ error: "ID, title, public URL and cover image are required." }, { status: 400 });

    const seed=archiveSeeds.find(p=>p.id===id);
    const saved=await withTransaction(async client=>{
      const existing=await client.query<{image_url:string;gallery:string[];slug:string}>("SELECT image_url,gallery,slug FROM website_projects WHERE id=$1 FOR UPDATE",[id]);
      const current=existing.rows[0];
      if(!current&&!seed)return false;
      const originalSlug=current?.slug||seed?.slug;
      if(originalSlug!==value.slug)throw new Error("SLUG_LOCKED");
      if(isPublicProxy(value.imageUrl)){if(!current?.image_url||isPublicProxy(current.image_url))throw new Error("IMAGE_PROXY");value.imageUrl=current.image_url;}
      value.gallery=value.gallery.map(url=>{
        if(!isPublicProxy(url))return url;
        const n=Number(new URL(url,"https://localhost").searchParams.get("index"));
        const original=current?.gallery?.[n];if(!original||isPublicProxy(original))throw new Error("IMAGE_PROXY");return original;
      });
      const existingImages=await client.query<{id:string;image_url:string}>(`SELECT image.id,image.image_url FROM website_project_section_images image JOIN website_project_sections section ON section.id=image.section_id WHERE section.project_id=$1`,[id]);
      const existingById=new Map(existingImages.rows.map(i=>[i.id,i.image_url]));
      value.sections=value.sections.map(section=>({...section,images:section.images.map(image=>{
        if(!isPublicProxy(image.image_url))return image;
        const original=existingById.get(image.id);if(!original||isPublicProxy(original))throw new Error("IMAGE_PROXY");return {...image,image_url:original};
      })}));
      const params=[value.slug,value.title,value.location,value.year,value.category,value.description,value.imageUrl,JSON.stringify(value.gallery),JSON.stringify(value.translations),JSON.stringify(legacySections(value.sections)),value.published,id];
      if(current)await client.query(`UPDATE website_projects SET slug=$1,title=$2,location=$3,year=$4,category=$5,description=$6,image_url=$7,gallery=$8,translations=$9,content_sections=$10,published=$11,updated_at=NOW() WHERE id=$12`,params);
      else await client.query(`INSERT INTO website_projects(slug,title,location,year,category,description,image_url,gallery,translations,content_sections,published,id) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,params);
      await replaceSections(client,id,value.sections);
      return true;
    });
    if(!saved)return NextResponse.json({error:"Website project not found."},{status:404});
    await audit("website_project.updated", "WebsiteProject", id, { actor: user.id, slug: value.slug });
    return NextResponse.json({ project: await getAdminWebsiteProject(id) });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const user = await requireServerUser(["Owner"]);
    const id = new URL(request.url).searchParams.get("id") || "";
    if (!id) return NextResponse.json({ error: "Project ID is required." }, { status: 400 });
    const removed=await withTransaction(async client=>{
      const row=await client.query<{slug:string}>("SELECT slug FROM website_projects WHERE id=$1 FOR UPDATE",[id]);
      const seed=archiveSeeds.find(p=>p.id===id||p.slug===row.rows[0]?.slug);
      if(seed){
        if(row.rows.length)await client.query(`UPDATE website_projects SET published=false,translations=jsonb_set(COALESCE(translations,'{}'::jsonb),'{_cms}',COALESCE(translations->'_cms','{}'::jsonb)||$2::jsonb),updated_at=NOW() WHERE id=$1`,[id,JSON.stringify({managed:true})]);
        else{
          const sections=contentSections(seed.content_sections);
          await client.query(`INSERT INTO website_projects(id,slug,title,location,year,category,description,image_url,gallery,translations,content_sections,published) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,false)`,[seed.id,seed.slug,seed.title,seed.location,seed.year,seed.category,seed.description,seed.image_url,JSON.stringify(seed.gallery),JSON.stringify({...seed.translations,_cms:{...seed.cms,managed:true}}),JSON.stringify(legacySections(sections))]);
          await replaceSections(client,seed.id,sections);
        }
        return true;
      }
      const result=await client.query("DELETE FROM website_projects WHERE id=$1 RETURNING id",[id]);return Boolean(result.rows.length);
    });
    if(!removed)return NextResponse.json({error:"Website project not found."},{status:404});
    await audit("website_project.deleted", "WebsiteProject", id, { actor: user.id });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
