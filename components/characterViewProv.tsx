import React from "react";
import { Platform } from "react-native";
import { WebView } from "react-native-webview";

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

const localUris: Record<Page, { uri: string } | number> = {
  midra:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/midra.html" }
      : require("./assets/midra.html"),
  melina:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/melina.html" }
      : require("./assets/melina.html"),
  margit:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/margit.html" }
      : require("./assets/margit.html"),
  godrick:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/godrick.html" }
      : require("./assets/godrick.html"),
  ranni:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/ranni.html" }
      : require("./assets/ranni.html"),
  radahn:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/radahn.html" }
      : require("./assets/radahn.html"),
  malenia:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/malenia.html" }
      : require("./assets/malenia.html"),
  godfrey:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/godfrey.html" }
      : require("./assets/godfrey.html"),
  marika:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/marika.html" }
      : require("./assets/marika.html"),
  alexander:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/alexander.html" }
      : require("./assets/alexander.html"),
  fia:
    Platform.OS === "android"
      ? { uri: "file:///android_asset/fia.html" }
      : require("./assets/fia.html"),
};

export function characterViewProv({ page }: { page: Page }) {
  const source = localUris[page];
  const remoteUri = { uri: `https://yourdomain.com/${page}.html` };
  return (
    <WebView
      originWhitelist={["*"]}
      allowFileAccess
      source={source}
      onError={() => {
        (this as any).setState({ source: remoteUri });
      }}
    />
  );
}
