import type { APIRoute } from "astro";
import satori from "satori";
import sharp from "sharp";
import { fontData, experimental_getFontFileURL } from "astro:assets";
import { getFontPathByWeight } from "@/utils/getFontPathByWeight";
import config from "@/config";

export const GET: APIRoute = async context => {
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
      fetch(experimental_getFontFileURL(serifRegular, context.url)).then(res =>
        res.arrayBuffer()
      ),
      fetch(experimental_getFontFileURL(serifSemiBold, context.url)).then(res =>
        res.arrayBuffer()
      ),
      fetch(experimental_getFontFileURL(sansRegular, context.url)).then(res =>
        res.arrayBuffer()
      ),
      fetch(experimental_getFontFileURL(sansMedium, context.url)).then(res =>
        res.arrayBuffer()
      ),
    ]);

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
              },
              children: [
                {
                  type: "span",
                  props: {
                    style: {
                      fontFamily: "Newsreader",
                      fontSize: 30,
                      fontWeight: 600,
                      letterSpacing: "-0.02em",
                    },
                    children: config.site.title,
                  },
                },
                {
                  type: "span",
                  props: {
                    style: {
                      fontSize: 16,
                      letterSpacing: "0.16em",
                      color: "#5f6673",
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
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      width: 56,
                      height: 4,
                      background: "#1f3fd0",
                      marginBottom: 28,
                    },
                  },
                },
                {
                  type: "p",
                  props: {
                    style: {
                      fontFamily: "Newsreader",
                      fontSize: 86,
                      lineHeight: 1,
                      fontWeight: 600,
                      letterSpacing: "-0.03em",
                      margin: 0,
                      maxWidth: "900px",
                    },
                    children: "Get found in search. Get quoted in AI answers.",
                  },
                },
                {
                  type: "p",
                  props: {
                    style: {
                      fontSize: 26,
                      lineHeight: 1.45,
                      color: "#5f6673",
                      margin: "26px 0 0",
                      maxWidth: "780px",
                    },
                    children: config.site.description,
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
                  props: { children: "Independent notes on AI search" },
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
