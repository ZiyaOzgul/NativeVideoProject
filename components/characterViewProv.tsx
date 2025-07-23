import { alexanderHtmlFile } from "@/assets/html/characters/alexander";
import { fiaHtmlFile } from "@/assets/html/characters/fia";
import { godfreyHtmlFile } from "@/assets/html/characters/godfrey";
import { godrickHtmlFile } from "@/assets/html/characters/godrick";
import { maleniaHtmlFile } from "@/assets/html/characters/malenia";
import { margitHtmlFile } from "@/assets/html/characters/margit";
import { marikaHtmlFile } from "@/assets/html/characters/marika";
import { melinaHtmlFile } from "@/assets/html/characters/melina";
import { midraHtmlFile } from "@/assets/html/characters/midra";
import { radahnHtmlFile } from "@/assets/html/characters/radahn";
import { ranniHtmlFile } from "@/assets/html/characters/ranni";
import { useRouter } from "expo-router";

import React, { useState } from "react";
import { WebView, WebViewProps } from "react-native-webview";

type Page =
  | "midra"
  | "melina"
  | "margit"
  | "godrick"
  | "ranni"
  | "radahn"
  | "malenia"
  | "godfrey"
  | "marika"
  | "alexander"
  | "fia";

interface CharacterViewProps {
  page: Page;
}
const htmlContents: Record<Page, WebViewProps["source"]> = {
  alexander: { html: alexanderHtmlFile },
  midra: { html: midraHtmlFile },
  melina: { html: melinaHtmlFile },
  margit: { html: margitHtmlFile },
  godrick: { html: godrickHtmlFile },
  ranni: { html: ranniHtmlFile },
  radahn: { html: radahnHtmlFile },
  malenia: { html: maleniaHtmlFile },
  godfrey: { html: godfreyHtmlFile },
  marika: { html: marikaHtmlFile },
  fia: { html: fiaHtmlFile },
};

export function CharacterViewProv({ page }: CharacterViewProps) {
  const [useRemote, setUseRemote] = useState(false);

  const handleError = () => {
    console.log(`error ${page}`);
    setUseRemote(true);
  };
  const router = useRouter();

  const handleMessage = (event: any) => {
    console.log("Message ");

    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === "navigate") {
        const characterId = data.character;
        switch (characterId) {
          default:
            console.log(characterId);
            router.push({
              pathname: "/(public)/(tabs)/Character",
              params: {
                characterId: characterId,
              },
            });
        }
      }
    } catch (error) {
      console.error("Message parsing error:", error);
    }
  };

  return (
    <WebView
      originWhitelist={["*"]}
      source={htmlContents[page]}
      onError={handleError}
      onHttpError={(syntheticEvent) => {
        const { nativeEvent } = syntheticEvent;
        console.log("WebView er: ", nativeEvent);
      }}
      onLoadEnd={(syntheticEvent) => {
        const { nativeEvent } = syntheticEvent;
        console.log("WebView loaded: ", nativeEvent.url);
      }}
      onMessage={handleMessage}
      style={{ flex: 1 }}
    />
  );
}
export default CharacterViewProv;
