import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export async function getStaticPaths() {
  const collections = ["components", "blocks", "starters"] as const;
  const paths = await Promise.all(
    collections.map(async (collection) => {
      const items = await getCollection(collection);
      return items.map((item) => ({
        params: { collection, slug: item.slug },
        props: {
          item,
          collection,
        },
      }));
    })
  );
  return paths.flat();
}

export const GET: APIRoute = async ({ params, props }) => {
  const { collection, slug } = params;
  const { item } = props;

  return new Response(JSON.stringify({ collection, slug }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};
