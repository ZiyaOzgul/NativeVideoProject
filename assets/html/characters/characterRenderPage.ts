type Detail = {
  label: string;
  value: string;
};

type Character = {
  id: string;
  name: string;
  title?: string;
  type?: string;
  image?: string;
  story?: string;
  quote?: string;
  details: Detail[];
};

type CharacterDetails = {
  characters: Record<string, Character>;
};

export function generateCharacterDetailsHTML(characterId: string) {
  const characterDetails = require("@/database/characterDetails.json");
  const character = characterDetails.characters[characterId];
  const allCharacters = Object.values(characterDetails.characters);

  if (!character) {
    return generateErrorHTML(characterId);
  }

  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${character.name} - ${character.title} | Elden Ring</title>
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
            max-width: 1000px;
            margin: 0 auto;
            padding: 20px;
          }

          .back-button {
            background: rgba(212, 175, 55, 0.1);
            border: 2px solid #d4af37;
            color: #d4af37;
            padding: 10px 20px;
            border-radius: 25px;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 30px;
            transition: all 0.3s ease;
            font-size: 0.9rem;
          }

          .back-button:hover {
            background: rgba(212, 175, 55, 0.2);
            transform: translateX(-5px);
          }

          .character-header {
            text-align: center;
            margin-bottom: 40px;
            position: relative;
          }

          .character-image {
            width: 200px;
            height: 200px;
            border-radius: 50%;
            object-fit: cover;
            border: 4px solid #d4af37;
            box-shadow: 0 0 30px rgba(212, 175, 55, 0.5);
            margin-bottom: 20px;
            transition: all 0.3s ease;
          }

          .character-image:hover {
            transform: scale(1.05);
            box-shadow: 0 0 40px rgba(212, 175, 55, 0.8);
          }

          .character-name {
            font-size: 3rem;
            font-weight: bold;
            color: #d4af37;
            text-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
            margin-bottom: 10px;
            letter-spacing: 2px;
          }

          .character-title {
            font-size: 1.5rem;
            color: #a0a0c0;
            font-style: italic;
            margin-bottom: 20px;
          }

          .character-type {
            display: inline-block;
            background: rgba(212, 175, 55, 0.2);
            color: #d4af37;
            padding: 8px 20px;
            border-radius: 25px;
            font-size: 1rem;
            font-weight: bold;
            border: 2px solid rgba(212, 175, 55, 0.3);
          }

          .character-content {
            background: linear-gradient(145deg, #2a2a4a 0%, #1a1a3a 100%);
            border: 2px solid #4a4a6a;
            border-radius: 20px;
            padding: 40px;
            margin-top: 40px;
            position: relative;
            overflow: hidden;
          }

          .character-content::before {
            content: "";
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(
              circle,
              rgba(212, 175, 55, 0.05) 0%,
              transparent 70%
            );
            animation: shimmer 4s ease-in-out infinite alternate;
          }

          @keyframes shimmer {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(5deg);
            }
          }

          .section-title {
            font-size: 1.8rem;
            color: #d4af37;
            margin-bottom: 20px;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
            position: relative;
            z-index: 1;
          }

          .description {
            font-size: 1.1rem;
            color: #c4b895;
            line-height: 1.8;
            margin-bottom: 30px;
            position: relative;
            z-index: 1;
            text-align: justify;
          }

          .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-top: 30px;
            position: relative;
            z-index: 1;
          }

          .stat-item {
            background: rgba(42, 42, 74, 0.5);
            border: 1px solid #4a4a6a;
            border-radius: 10px;
            padding: 20px;
            text-align: center;
          }

          .stat-label {
            font-size: 1rem;
            color: #a0a0c0;
            margin-bottom: 10px;
          }

          .stat-value {
            font-size: 1.3rem;
            color: #d4af37;
            font-weight: bold;
          }

          .quote {
            background: rgba(212, 175, 55, 0.1);
            border-left: 4px solid #d4af37;
            padding: 20px;
            margin: 30px 0;
            font-style: italic;
            font-size: 1.1rem;
            color: #e4d4a7;
            position: relative;
            z-index: 1;
          }

          .ornament {
            text-align: center;
            font-size: 2rem;
            color: #d4af37;
            margin: 40px 0;
            opacity: 0.7;
          }

          .character-navigation {
            background: linear-gradient(145deg, #2a2a4a 0%, #1a1a3a 100%);
            border: 2px solid #4a4a6a;
            border-radius: 20px;
            padding: 30px;
            margin-top: 40px;
            position: relative;
            z-index: 1;
          }

          .nav-title {
            font-size: 1.5rem;
            color: #d4af37;
            margin-bottom: 20px;
            text-align: center;
          }

          .character-links {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
          }

          .character-link {
            background: rgba(212, 175, 55, 0.1);
            border: 2px solid rgba(212, 175, 55, 0.3);
            color: #d4af37;
            padding: 15px;
            border-radius: 10px;
            text-decoration: none;
            text-align: center;
            transition: all 0.3s ease;
            font-size: 0.9rem;
          }

          .character-link:hover {
            background: rgba(212, 175, 55, 0.2);
            border-color: #d4af37;
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
          }

          .character-link.current {
            background: rgba(212, 175, 55, 0.3);
            border-color: #d4af37;
            cursor: default;
          }

          @media (max-width: 768px) {
            .character-name {
              font-size: 2.5rem;
            }

            .character-content {
              padding: 25px;
            }

            .character-image {
              width: 150px;
              height: 150px;
            }

            .character-links {
              grid-template-columns: 1fr;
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
          <div class="character-header">
            <img
              class="character-image"
              src="${character.image}"
              alt="${character.name}"
              onerror="this.src='https://via.placeholder.com/200x200/2a2a4a/d4af37?text=${
                character.name
              }'"
            />
            <h1 class="character-name glow-effect">${character.name}</h1>
            <p class="character-title">${character.title}</p>
            <div class="character-type">${character.type}</div>
          </div>

          <div class="ornament">⚔️ ⚡ ⚔️</div>

          <div class="character-content">
            <h2 class="section-title">Story & Lore</h2>
            <div class="description">
              ${character.story}
            </div>

            <div class="quote">
              "${character.quote}"
            </div>

            <h2 class="section-title">Character Details</h2>
            <div class="stats-grid">
              ${character.details
                .map(
                  (detail) => `
                <div class="stat-item">
                  <div class="stat-label">${detail.label}</div>
                  <div class="stat-value">${detail.value}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="character-navigation">
            <h2 class="nav-title">Other Characters</h2>
            <div class="character-links">
              ${allCharacters
                .map(
                  (char) => `
                <a 
                  href="#${char.id}" 
                  class="character-link ${
                    char.id === characterId ? "current" : ""
                  }"
                  onclick="navigateToCharacter('${char.id}')"
                >
                  ${char.name}
                </a>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="ornament">⚔️ ⚡ ⚔️</div>
        </div>

        <script>
          function navigateToCharacter(characterId) {
        if (window.ReactNativeWebView) {
          window.ReactNativeWebView.postMessage(
            JSON.stringify({
              type: "navigate",
              character: characterId,
            })
          );
        } else {
          console.log("Navigating to character:", characterId);
        }
      }

          function navigateBack() {
            if (window.ReactNativeWebView) {
              window.ReactNativeWebView.postMessage(
                JSON.stringify({
                  type: "back",
                })
              );
            } else {
              console.log("Navigating back to character list");
            }
          }

          document.addEventListener("DOMContentLoaded", function () {
            const elements = document.querySelectorAll(
              ".character-header, .character-content, .character-navigation"
            );
            elements.forEach((el, index) => {
              el.style.opacity = "0";
              el.style.transform = "translateY(30px)";
              setTimeout(() => {
                el.style.transition = "all 0.8s ease";
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
              }, index * 200);
            });
          });
        </script>
      </body>
    </html>
  `;
}

function generateErrorHTML(characterId: string) {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Character Not Found | Elden Ring</title>
        <style>
          body {
            font-family: "Georgia", serif;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%);
            min-height: 100vh;
            color: #d4af37;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
          }
          .error-container {
            background: linear-gradient(145deg, #2a2a4a 0%, #1a1a3a 100%);
            border: 2px solid #4a4a6a;
            border-radius: 20px;
            padding: 40px;
          }
          .error-title {
            font-size: 2rem;
            color: #ff6b6b;
            margin-bottom: 20px;
          }
          .error-message {
            font-size: 1.1rem;
            color: #c4b895;
            margin-bottom: 20px;
          }
          .back-button {
            background: rgba(212, 175, 55, 0.1);
            border: 2px solid #d4af37;
            color: #d4af37;
            padding: 10px 20px;
            border-radius: 25px;
            text-decoration: none;
            display: inline-block;
          }
        </style>
      </head>
      <body>
        <div class="error-container">
          <h1 class="error-title">Character Not Found</h1>
          <p class="error-message">The character "${characterId}" could not be found.</p>
          <a href="#" class="back-button" onclick="navigateBack()">← Back to Characters</a>
        </div>
        <script>
          function navigateBack() {
            if (window.ReactNativeWebView) {
              window.ReactNativeWebView.postMessage(
                JSON.stringify({ type: "back" })
              );
            }
          }
        </script>
      </body>
    </html>
  `;
}
