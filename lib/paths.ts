export const slugToPath = (slug: string[] | undefined) => (slug?.length ? `/${slug.join("/")}/` : "/");

export const pathToSlug = (path: string) => path.split("/").filter(Boolean);
