import { useRouter } from "expo-router";
import React from "react";
import { Alert, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

const index = () => {
  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Elden Ring Characters</title>
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: "Georgia", serif;
        background: linear-gradient(
          135deg,
          #1a1a2e 0%,
          #16213e 50%,
          #0f0f23 100%
        );
        min-height: 100vh;
        color: #d4af37;
        overflow-x: hidden;
      }

      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
      }

      .header {
        text-align: center;
        margin-bottom: 40px;
        position: relative;
      }

      .title {
        font-size: 3.5rem;
        font-weight: bold;
        color: #d4af37;
        text-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
        margin-bottom: 10px;
        letter-spacing: 2px;
      }

      .subtitle {
        font-size: 1.2rem;
        color: #8b7355;
        opacity: 0.9;
      }

      .characters-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 25px;
        margin-top: 40px;
      }

      .character-card {
        background: linear-gradient(145deg, #2a2a4a 0%, #1a1a3a 100%);
        border: 2px solid #4a4a6a;
        border-radius: 15px;
        padding: 25px;
        text-decoration: none;
        color: inherit;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        cursor: pointer;
      }

      .character-card::before {
        content: "";
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(
          circle,
          rgba(212, 175, 55, 0.1) 0%,
          transparent 70%
        );
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .character-card:hover::before {
        opacity: 1;
      }

      .character-card:hover {
        transform: translateY(-8px);
        border-color: #d4af37;
        box-shadow: 0 15px 40px rgba(212, 175, 55, 0.3);
      }

      .character-name {
        font-size: 1.8rem;
        font-weight: bold;
        margin-bottom: 12px;
        color: #d4af37;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
      }

      .character-title {
        font-size: 1rem;
        color: #a0a0c0;
        margin-bottom: 15px;
        font-style: italic;
      }

      .character-description {
        font-size: 0.9rem;
        color: #8b7355;
        line-height: 1.6;
        margin-bottom: 15px;
      }

      .character-type {
        display: inline-block;
        background: rgba(212, 175, 55, 0.2);
        color: #d4af37;
        padding: 5px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: bold;
        border: 1px solid rgba(212, 175, 55, 0.3);
      }

      .ornament {
        text-align: center;
        font-size: 2rem;
        color: #d4af37;
        margin: 40px 0;
        opacity: 0.7;
      }

      @media (max-width: 768px) {
        .title {
          font-size: 2.5rem;
        }

        .characters-grid {
          grid-template-columns: 1fr;
          gap: 20px;
        }

        .character-card {
          padding: 20px;
        }
      }

      .glow-effect {
        animation: glow 2s ease-in-out infinite alternate;
      }

      @keyframes glow {
        from {
          text-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
        }
        to {
          text-shadow: 0 0 30px rgba(212, 175, 55, 0.8);
        }
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1 class="title glow-effect">Elden Ring Characters</h1>
        <p class="subtitle">Choose your path, Tarnished</p>
      </div>

      <div class="ornament">⚔️ ⚡ ⚔️</div>

      <div class="characters-grid">
        <a
          href="#melina"
          class="character-card"
          onclick="navigateToCharacter('melina')"
        >
          <div class="character-name">Melina</div>
          <div class="character-title">The Kindling Maiden</div>
          <div class="character-description">
            A mysterious maiden who guides the Tarnished on their journey to
            become Elden Lord.
          </div>
          <div class="character-type">Guide</div>
        </a>

        <a
          href="#margit"
          class="character-card"
          onclick="navigateToCharacter('margit')"
        >
          <div class="character-name">Margit</div>
          <div class="character-title">The Fell Omen</div>
          <div class="character-description">
            A powerful Omen and the first major boss encounter in Stormveil
            Castle.
          </div>
          <div class="character-type">Boss</div>
        </a>

        <a
          href="#godrick"
          class="character-card"
          onclick="navigateToCharacter('godrick')"
        >
          <div class="character-name">Godrick</div>
          <div class="character-title">The Grafted</div>
          <div class="character-description">
            A demigod who grafts limbs and appendages onto his body to gain
            power.
          </div>
          <div class="character-type">Demigod</div>
        </a>

        <a
          href="#ranni"
          class="character-card"
          onclick="navigateToCharacter('ranni')"
        >
          <div class="character-name">Ranni</div>
          <div class="character-title">The Witch</div>
          <div class="character-description">
            A mysterious witch with her own agenda involving the Dark Moon and
            stars.
          </div>
          <div class="character-type">Witch</div>
        </a>

        <a
          href="#radahn"
          class="character-card"
          onclick="navigateToCharacter('radahn')"
        >
          <div class="character-name">Radahn</div>
          <div class="character-title">The Starscourge</div>
          <div class="character-description">
            A mighty demigod warrior who conquered the stars and rides his loyal
            horse Leonard.
          </div>
          <div class="character-type">Demigod</div>
        </a>

        <a
          href="#malenia"
          class="character-card"
          onclick="navigateToCharacter('malenia')"
        >
          <div class="character-name">Malenia</div>
          <div class="character-title">Blade of Miquella</div>
          <div class="character-description">
            The most feared warrior in the Lands Between, cursed with scarlet
            rot.
          </div>
          <div class="character-type">Demigod</div>
        </a>

        <a
          href="#torrent"
          class="character-card"
          onclick="navigateToCharacter('torrent')"
        >
          <div class="character-name">Torrent</div>
          <div class="character-title">The Spectral Steed</div>
          <div class="character-description">
            A loyal spectral horse that aids the Tarnished in their journey
            across the Lands Between.
          </div>
          <div class="character-type">Companion</div>
        </a>

        <a
          href="#godfrey"
          class="character-card"
          onclick="navigateToCharacter('godfrey')"
        >
          <div class="character-name">Godfrey</div>
          <div class="character-title">The First Elden Lord</div>
          <div class="character-description">
            The first Tarnished and former Elden Lord who was banished from the
            Lands Between.
          </div>
          <div class="character-type">Elden Lord</div>
        </a>

        <a
          href="#marika"
          class="character-card"
          onclick="navigateToCharacter('marika')"
        >
          <div class="character-name">Queen Marika</div>
          <div class="character-title">The Eternal</div>
          <div class="character-description">
            The current goddess and vessel of the Elden Ring, mother to the
            demigods.
          </div>
          <div class="character-type">Goddess</div>
        </a>

        <a
          href="#blaidd"
          class="character-card"
          onclick="navigateToCharacter('blaidd')"
        >
          <div class="character-name">Blaidd</div>
          <div class="character-title">The Half-Wolf</div>
          <div class="character-description">
            A loyal half-wolf warrior who serves Ranni the Witch as her shadow.
          </div>
          <div class="character-type">Warrior</div>
        </a>

        <a
          href="#alexander"
          class="character-card"
          onclick="navigateToCharacter('alexander')"
        >
          <div class="character-name">Alexander</div>
          <div class="character-title">Iron Fist</div>
          <div class="character-description">
            A living jar warrior who seeks to become the greatest warrior
            through battle.
          </div>
          <div class="character-type">Jar Warrior</div>
        </a>

        <a
          href="#fia"
          class="character-card"
          onclick="navigateToCharacter('fia')"
        >
          <div class="character-name">Fia</div>
          <div class="character-title">Deathbed Companion</div>
          <div class="character-description">
            A mysterious woman who offers comfort to champions and seeks to
            restore Those Who Live in Death.
          </div>
          <div class="character-type">Companion</div>
        </a> <a
          href="#midra"
          class="character-card"
          onclick="navigateToCharacter('midra')"
        >
          <div class="character-name">Midra</div>
          <div class="character-title">God of frenzied flame</div>
          <div class="character-description">
          May The Chaos Take The World!
          </div>
          <div class="character-type">Companion</div>
        </a>
      </div>

      <div class="ornament">⚔️ ⚡ ⚔️</div>
    </div>

    <script>
      function navigateToCharacter(characterId) {
        // React Native WebView ile iletişim kurma
        if (window.ReactNativeWebView) {
          window.ReactNativeWebView.postMessage(
            JSON.stringify({
              type: "navigate",
              character: characterId,
            })
          );
        } else {
          // Fallback for testing in browser
          console.log("Navigating to character:", characterId);
          alert("Would navigate to: " + characterId);
        }
      }

    
      document.addEventListener("DOMContentLoaded", function () {
        const cards = document.querySelectorAll(".character-card");
        cards.forEach((card, index) => {
          card.style.opacity = "0";
          card.style.transform = "translateY(50px)";
          setTimeout(() => {
            card.style.transition = "all 0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, index * 100);
        });
      });
    </script>
  </body>
</html>

`;
  const htmlContentImport = require("@/assets/html/base.html");
  const router = useRouter();
  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);

      if (data.type === "navigate") {
        const characterId = data.character;

        switch (characterId) {
          case "melina":
            console.log("melina");

            break;
          case "midra":
            console.log("midra");
            router.push("/(public)/(tabs)/Video");
            break;
          case "margit":
            Alert.alert("Navigation", "Margit sayfasına yönlendiriliyor...");
            break;
          case "godrick":
            Alert.alert("Navigation", "Godrick sayfasına yönlendiriliyor...");
            break;

          default:
            Alert.alert(
              "Navigation",
              `${characterId} sayfasına yönlendiriliyor...`
            );
        }
      }
    } catch (error) {
      console.error("Message parsing error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{ html: htmlContent }}
        style={styles.webView}
        onMessage={handleMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        showsVerticalScrollIndicator={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  webView: {
    flex: 1,
  },
});

export default index;
