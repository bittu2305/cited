import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import satori from "satori";
import sharp from "sharp";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";
import { getPostSlug } from "@/utils/getPostPaths";
import { postFilter } from "@/utils/postFilter";
import { getCluster } from "@/data/clusters";
import config from "@/config";

export async function getStaticPaths() {
  if (!config.features.dynamicOgImage) {
    return [];
  }

  const posts = await getCollection("posts").then(p =>
    p.filter(post => postFilter(post) && !post.data.ogImage)
  );

  return posts.map(post => ({
    params: { slug: getPostSlug(post.id, post.filePath) },
    props: post,
  }));
}

export const GET: APIRoute = async ({ props, url }) => {
  if (!config.features.dynamicOgImage) {
    return new Response(null, { status: 404, statusText: "Not found" });
  }

  const serif = fontData["--font-newsreader"];
  const sans = fontData["--font-inter"];
  const serifRegular = getFontPathByWeight(serif, 400);
  const serifSemiBold = getFontPathByWeight(serif, 600);
  const sansRegular = getFontPathByWeight(sans, 400);
  const sansMedium = getFontPathByWeight(sans, 500);

  if (!serifRegular || !serifSemiBold || !sansRegular || !sansMedium) {
    throw new Error("Cannot find the font path.");
  }

  const [serifRegularData, serifSemiBoldData, sansRegularData, sansMediumData] =
    await Promise.all([
      fetch(experimental_getFontFileURL(serifRegular, url)).then(res =>
        res.arrayBuffer()
      ),
      fetch(experimental_getFontFileURL(serifSemiBold, url)).then(res =>
        res.arrayBuffer()
      ),
      fetch(experimental_getFontFileURL(sansRegular, url)).then(res =>
        res.arrayBuffer()
      ),
      fetch(experimental_getFontFileURL(sansMedium, url)).then(res =>
        res.arrayBuffer()
      ),
    ]);

  const cluster = getCluster(props.data.cluster);
  const label = (cluster?.name ?? "Cited").toUpperCase();

  const svg = await satori(
    {
      key: null,
      type: "div",
      props: {
        style: {
          background: "#fcfbf8",
          color: "#14161b",
          width: "100%",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "Inter",
          border: "1px solid #e2dfd6",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 22,
              },
              children: [
                {
                  type: "span",
                  props: {
                    style: {
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                      fontFamily: "Newsreader",
                      fontSize: 30,
                    },
                    children: config.site.title,
                  },
                },
                {
                  type: "span",
                  props: {
                    style: {
                      letterSpacing: "0.16em",
                      color: "#5f6673",
                      fontSize: 16,
                    },
                    children: "AI SEARCH FIELD GUIDE",
                  },
                },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                flexDirection: "column",
                maxHeight: "360px",
                overflow: "hidden",
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      marginBottom: 24,
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            width: 44,
                            height: 4,
                            background: "#1f3fd0",
                          },
                        },
                      },
                      {
                        type: "span",
                        props: {
                          style: {
                            fontSize: 16,
                            letterSpacing: "0.16em",
                            color: "#1f3fd0",
                            fontWeight: 500,
                          },
                          children: label,
                        },
                      },
                    ],
                  },
                },
                {
                  type: "p",
                  props: {
                    style: {
                      fontFamily: "Newsreader",
                      fontSize: 62,
                      lineHeight: 1.08,
                      fontWeight: 600,
                      letterSpacing: "-0.025em",
                      margin: 0,
                    },
                    children: props.data.title,
                  },
                },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                borderTop: "1px solid #e2dfd6",
                paddingTop: 22,
                fontSize: 20,
                color: "#5f6673",
              },
              children: [
                {
                  type: "span",
                  props: {
                    children: `By ${props.data.author}`,
                  },
                },
                {
                  type: "span",
                  props: {
                    style: { color: "#14161b" },
                    children: new URL(config.site.url).hostname,
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: [
        {
          name: "Newsreader",
          data: serifRegularData,
          weight: 400,
          style: "normal",
        },
        {
          name: "Newsreader",
          data: serifSemiBoldData,
          weight: 600,
          style: "normal",
        },
        {
          name: "Inter",
          data: sansRegularData,
          weight: 400,
          style: "normal",
        },
        {
          name: "Inter",
          data: sansMediumData,
          weight: 500,
          style: "normal",
        },
      ],
    }
  );

  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: { "Content-Type": "image/png" },
  });
};
