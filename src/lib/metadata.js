export function createSlugMetadataLoader({ getBySlug, notFoundTitle, buildMetadata }) {
  return async function generateMetadata({ params }) {
    const { slug } = await params;
    const entity = await getBySlug(slug);

    if (!entity) {
      return { title: notFoundTitle };
    }

    return buildMetadata(entity);
  };
}
