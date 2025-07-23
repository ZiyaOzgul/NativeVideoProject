export const midraHtmlFile = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Midra - Lord of Frenzied Flame | Elden Ring</title>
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
          #2e1a1a 0%,
          #3e2116 50%,
          #230f0f 100%
        );
        min-height: 100vh;
        color: #ff6b35;
        overflow-x: hidden;
      }

      .container {
        max-width: 1000px;
        margin: 0 auto;
        padding: 20px;
      }

      .back-button {
        background: rgba(255, 107, 53, 0.1);
        border: 2px solid #ff6b35;
        color: #ff6b35;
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
        background: rgba(255, 107, 53, 0.2);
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
        border: 4px solid #ff6b35;
        box-shadow: 0 0 30px rgba(255, 107, 53, 0.5);
        margin-bottom: 20px;
        transition: all 0.3s ease;
      }

      .character-image:hover {
        transform: scale(1.05);
        box-shadow: 0 0 40px rgba(255, 107, 53, 0.8);
      }

      .character-name {
        font-size: 3rem;
        font-weight: bold;
        color: #ff6b35;
        text-shadow: 0 0 20px rgba(255, 107, 53, 0.5);
        margin-bottom: 10px;
        letter-spacing: 2px;
      }

      .character-title {
        font-size: 1.5rem;
        color: #c09080;
        font-style: italic;
        margin-bottom: 20px;
      }

      .character-type {
        display: inline-block;
        background: rgba(255, 107, 53, 0.2);
        color: #ff6b35;
        padding: 8px 20px;
        border-radius: 25px;
        font-size: 1rem;
        font-weight: bold;
        border: 2px solid rgba(255, 107, 53, 0.3);
      }

      .character-content {
        background: linear-gradient(145deg, #4a2a2a 0%, #3a1a1a 100%);
        border: 2px solid #6a4a4a;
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
          rgba(255, 107, 53, 0.05) 0%,
          transparent 70%
        );
        animation: flicker 3s ease-in-out infinite alternate;
      }

      @keyframes flicker {
        0% {
          transform: rotate(0deg) scale(1);
          opacity: 0.3;
        }
        50% {
          opacity: 0.6;
        }
        100% {
          transform: rotate(3deg) scale(1.02);
          opacity: 0.3;
        }
      }

      .section-title {
        font-size: 1.8rem;
        color: #ff6b35;
        margin-bottom: 20px;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        position: relative;
        z-index: 1;
      }

      .description {
        font-size: 1.1rem;
        color: #d4a495;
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
        background: rgba(74, 42, 42, 0.5);
        border: 1px solid #6a4a4a;
        border-radius: 10px;
        padding: 20px;
        text-align: center;
      }

      .stat-label {
        font-size: 1rem;
        color: #c09080;
        margin-bottom: 10px;
      }

      .stat-value {
        font-size: 1.3rem;
        color: #ff6b35;
        font-weight: bold;
      }

      .quote {
        background: rgba(255, 107, 53, 0.1);
        border-left: 4px solid #ff6b35;
        padding: 20px;
        margin: 30px 0;
        font-style: italic;
        font-size: 1.1rem;
        color: #f4c4a7;
        position: relative;
        z-index: 1;
      }

      .ornament {
        text-align: center;
        font-size: 2rem;
        color: #ff6b35;
        margin: 40px 0;
        opacity: 0.7;
      }

      .character-navigation {
        background: linear-gradient(145deg, #4a2a2a 0%, #3a1a1a 100%);
        border: 2px solid #6a4a4a;
        border-radius: 20px;
        padding: 30px;
        margin-top: 40px;
        position: relative;
        z-index: 1;
      }

      .nav-title {
        font-size: 1.5rem;
        color: #ff6b35;
        margin-bottom: 20px;
        text-align: center;
      }

      .character-links {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 15px;
      }

      .character-link {
        background: rgba(255, 107, 53, 0.1);
        border: 2px solid rgba(255, 107, 53, 0.3);
        color: #ff6b35;
        padding: 15px;
        border-radius: 10px;
        text-decoration: none;
        text-align: center;
        transition: all 0.3s ease;
        font-size: 0.9rem;
      }

      .character-link:hover {
        background: rgba(255, 107, 53, 0.2);
        border-color: #ff6b35;
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
      }

      .character-link.current {
        background: rgba(255, 107, 53, 0.3);
        border-color: #ff6b35;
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
        animation: frenzy-glow 2s ease-in-out infinite alternate;
      }

      @keyframes frenzy-glow {
        from {
          text-shadow: 0 0 20px rgba(255, 107, 53, 0.5);
        }
        to {
          text-shadow: 0 0 30px rgba(255, 107, 53, 0.8),
            0 0 40px rgba(255, 180, 0, 0.4);
        }
      }
    </style>
  </head>
  <body>
    <div class="container">
      

      <div class="character-header">
        <img
          class="character-image"
          src="https://eldenring.wiki.fextralife.com/file/Elden-Ring/midra_lord_of_frenzied_flame_boss_shadow_of_the_erdtree_elden_ring_wiki_guide.jpg"
          alt="Midra"
        />
        <h1 class="character-name glow-effect">Midra</h1>
        <p class="character-title">Lord of Frenzied Flame</p>
        <div class="character-type">Tragic Boss</div>
      </div>

      <div class="ornament">🔥 ⚡ 🔥</div>

      <div class="character-content">
        <h2 class="section-title">Story & Lore</h2>
        <div class="description">
          Midra, once known as the Great Sage Midra, was a respected scholar who
          attempted to become a Lord of Frenzied Flame. He lived in his grand
          manse with his beloved Nanaya during the golden age of the Hornsent.
          When the Hornsent discovered his forbidden pursuit of the Frenzied
          Flame, they impaled him with the Greatsword of Damnation, whose golden
          barbs spread throughout his entire body, forcing him to endure
          unimaginable pain. The Hornsent damned Midra because the Frenzied
          Flame was forbidden, yet he survived this torment for ages, unable to
          fully embrace the flame due to his love for Nanaya. His tragic
          transformation represents one of the most gruesome and heartbreaking
          stories in the Shadow of the Erdtree expansion.
        </div>

        <div class="quote">
          "Enough... I have endured... more than enough... I ask you forgive me,
          dearest Nanaya... Ahhhhhh..."
        </div>

        <h2 class="section-title">Character Details</h2>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-label">Former Title</div>
            <div class="stat-value">Great Sage</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Location</div>
            <div class="stat-value">Midra's Manse</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Beloved</div>
            <div class="stat-value">Nanaya</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Fate</div>
            <div class="stat-value">Eternal Torment</div>
          </div>
        </div>

        <h2 class="section-title">The Tragic Tale</h2>
        <div class="description">
          Midra was once well-respected by the servants of his house, who
          referred to him as the Great Midra, and his house was surrounded by a
          thick forest. Nanaya was Midra's lady of the Manse, and she left him
          conflicted about embracing the Flame outright. Nanaya perished long
          before the events of the game, and had lore significance to the
          Abyssal Woods. The Hornsent locked him away in the Abyssal Woods, as
          it is highly unlikely anyone will make it to him. When the Tarnished
          finally encounters him, they offer him mercy by ending his centuries
          of suffering, preventing the Frenzied Flame from causing further
          devastation.
        </div>
      </div>

      <div class="character-navigation">
        <h2 class="nav-title">Other Characters</h2>
        <div class="character-links">
       <a href="#melina" class="character-link current"  onclick="navigateToCharacter('melina')">Melina</a>
          <a href="#margit" class="character-link"  onclick="navigateToCharacter('margit')">Margit</a>
          <a href="#godrick" class="character-link"  onclick="navigateToCharacter('godrick')">Godrick</a>
          <a href="#ranni" class="character-link"  onclick="navigateToCharacter('ranni')">Ranni</a>
          <a href="#radahn" class="character-link"  onclick="navigateToCharacter('radahn')">Radahn</a>
          <a href="#malenia" class="character-link"  onclick="navigateToCharacter('malenia')">Malenia</a>
          <a href="#godfrey" class="character-link"  onclick="navigateToCharacter('godfrey')">Godfrey</a>
          <a href="#marika" class="character-link"  onclick="navigateToCharacter('marika')">Queen Marika</a>
          <a href="#midra" class="character-link current" onclick="navigateToCharacter('midra')" >Midra</a>
          <a href="#alexander" class="character-link"  onclick="navigateToCharacter('alexander')">Alexander</a>
          <a href="#fia" class="character-link"  onclick="navigateToCharacter('fia')">Fia</a>
        </div>
      </div>

      <div class="ornament">🔥 ⚡ 🔥</div>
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
