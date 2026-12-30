export const origin =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const metadataFor = (
  title: string,
  path: string,
  description = "Outdoor gear for wet city streets and wooded trails.",
  image = "/field/portland.webp",
) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [image] },
});
