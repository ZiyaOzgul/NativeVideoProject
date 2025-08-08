export const characterDatabase = require("@/database/characterDatabase.json");
export const indexHtmlPage = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Elden Ring Characters</title>
        <style>
       
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: "Georgia", serif; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%); min-height: 100vh; color: #d4af37; overflow-x: hidden; }
          .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
          .header { text-align: center; margin-bottom: 40px; position: relative; }
          .title { font-size: 3.5rem; font-weight: bold; color: #d4af37; text-shadow: 0 0 20px rgba(212, 175, 55, 0.5); margin-bottom: 10px; letter-spacing: 2px; }
          .subtitle { font-size: 1.2rem; color: #8b7355; opacity: 0.9; }
          .characters-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; margin-top: 40px; }
          .character-card { background: linear-gradient(145deg, #2a2a4a 0%, #1a1a3a 100%); border: 2px solid #4a4a6a; border-radius: 15px; padding: 25px; text-decoration: none; color: inherit; transition: all 0.3s ease; position: relative; overflow: hidden; cursor: pointer; }
          .character-card::before { content: ""; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%); opacity: 0; transition: opacity 0.3s ease; }
          .character-card:hover::before { opacity: 1; }
          .character-card:hover { transform: translateY(-8px); border-color: #d4af37; box-shadow: 0 15px 40px rgba(212, 175, 55, 0.3); }
          .character-name { font-size: 1.8rem; font-weight: bold; margin-bottom: 12px; color: #d4af37; text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5); }
          .character-title { font-size: 1rem; color: #a0a0c0; margin-bottom: 15px; font-style: italic; }
          .character-description { font-size: 0.9rem; color: #8b7355; line-height: 1.6; margin-bottom: 15px; }
          .character-type { display: inline-block; background: rgba(212, 175, 55, 0.2); color: #d4af37; padding: 5px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: bold; border: 1px solid rgba(212, 175, 55, 0.3); }
          .ornament { text-align: center; font-size: 2rem; color: #d4af37; margin: 40px 0; opacity: 0.7; }
          .glow-effect { animation: glow 2s ease-in-out infinite alternate; }
          @keyframes glow { from { text-shadow: 0 0 20px rgba(212, 175, 55, 0.5); } to { text-shadow: 0 0 30px rgba(212, 175, 55, 0.8); } }
          @media (max-width: 768px) { .title { font-size: 2.5rem; } .characters-grid { grid-template-columns: 1fr; gap: 20px; } .character-card { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 class="title glow-effect">Elden Ring Characters</h1>
            <p class="subtitle">Choose your character data</p>
          </div>
          <div class="ornament">⚔️ ⚡ ⚔️</div>
          <div id="characters-grid" class="characters-grid"></div>
          <div class="ornament">⚔️ ⚡ ⚔️</div>
        </div>

        <script>
          const charactersData = ${JSON.stringify(
            characterDatabase.characters
          )};

          function renderCharacters() {
            const grid = document.getElementById("characters-grid");
            
            if (!charactersData || charactersData.length === 0) {
              grid.innerHTML = '<div style="text-align: center; color: #ff6b6b;">No characters data found.</div>';
              return;
            }

            grid.innerHTML = charactersData
              .map(character => 
                \`<a
                  href="#\${character.id || character.name.toLowerCase()}"
                  class="character-card"
                  onclick="navigateToCharacter('\${character.id || character.name.toLowerCase()}')"
                >
                  <div class="character-name">\${character.name}</div>
                  <div class="character-title">\${character.title}</div>
                  <div class="character-description">\${character.description}</div>
                  <div class="character-type">\${character.type}</div>
                </a>\`
              )
              .join("");

            animateCards();
          }

          function animateCards() {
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
          }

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

          document.addEventListener("DOMContentLoaded", function () {
            renderCharacters();
          });
        </script>
      </body>
    </html>
  `;
