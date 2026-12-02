/* ==========================================================================
   Little Echoes — Procedural SVG Hong Kong Scenes & Age-Evolving Portraits
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};

window.LittleEchoes.Art = (() => {
  /**
   * ------------------------------------------------------------------------
   * HONG KONG SCENE BACKGROUNDS (1200x700 responsive SVG viewBox)
   * ------------------------------------------------------------------------
   */
  const BACKGROUNDS = {
    hk_living_room: () => `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lr-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7c894"/>
            <stop offset="55%" stop-color="#f5dfbe"/>
            <stop offset="100%" stop-color="#d8e3e7"/>
          </linearGradient>
          <linearGradient id="lr-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f4ece0"/>
            <stop offset="100%" stop-color="#e5d8c5"/>
          </linearGradient>
        </defs>
        <!-- Warm Compact Flat Walls -->
        <rect width="1200" height="700" fill="url(#lr-wall)"/>
        <rect y="510" width="1200" height="190" fill="#c9a985"/>
        <line x1="0" y1="510" x2="1200" y2="510" stroke="#b3916c" stroke-width="5"/>

        <!-- Large Window Overlooking HK High-Rises -->
        <rect x="290" y="70" width="620" height="330" rx="6" fill="url(#lr-sky)" stroke="#6e635b" stroke-width="10"/>
        <!-- Distant HK Estate Towers -->
        <g fill="#9ba9b5" opacity="0.65">
          <rect x="315" y="160" width="68" height="235"/>
          <rect x="395" y="120" width="82" height="275"/>
          <rect x="490" y="185" width="64" height="210"/>
          <rect x="655" y="135" width="76" height="260"/>
          <rect x="745" y="175" width="72" height="220"/>
          <rect x="830" y="150" width="62" height="245"/>
        </g>
        <!-- Tiny Lit Apartment Windows -->
        <g fill="#fff1c4" opacity="0.75">
          <rect x="410" y="145" width="12" height="14"/><rect x="434" y="145" width="12" height="14"/>
          <rect x="410" y="180" width="12" height="14"/><rect x="454" y="210" width="12" height="14"/>
          <rect x="670" y="160" width="12" height="14"/><rect x="698" y="192" width="12" height="14"/>
          <rect x="762" y="205" width="12" height="14"/><rect x="846" y="182" width="12" height="14"/>
        </g>
        <!-- Window Grille & Curtains -->
        <line x1="600" y1="70" x2="600" y2="400" stroke="#6e635b" stroke-width="8"/>
        <line x1="290" y1="245" x2="910" y2="245" stroke="#6e635b" stroke-width="5"/>
        <path d="M275 62 L355 62 L335 415 L275 415 Z" fill="#d9c6b0" opacity="0.9"/>
        <path d="M925 62 L845 62 L865 415 L925 415 Z" fill="#d9c6b0" opacity="0.9"/>

        <!-- Wall AC Unit (Classic HK Detail) -->
        <rect x="960" y="90" width="180" height="58" rx="10" fill="#fbfaf7" stroke="#d5cfc5" stroke-width="3"/>
        <line x1="976" y1="132" x2="1124" y2="132" stroke="#b9b2a8" stroke-width="4" stroke-linecap="round"/>

        <!-- Bookshelf & Kid Toy Basket on Left -->
        <rect x="48" y="230" width="175" height="280" rx="6" fill="#b7895c"/>
        <rect x="60" y="248" width="150" height="72" fill="#9a7048"/>
        <rect x="60" y="336" width="150" height="72" fill="#9a7048"/>
        <rect x="60" y="424" width="150" height="72" fill="#9a7048"/>
        <!-- Storybooks -->
        <rect x="70" y="266" width="18" height="54" rx="2" fill="#d86c57"/>
        <rect x="92" y="274" width="16" height="46" rx="2" fill="#5e8fb3"/>
        <rect x="112" y="262" width="20" height="58" rx="2" fill="#e2b45a"/>
        <rect x="136" y="272" width="18" height="48" rx="2" fill="#6aa57b"/>

        <!-- Play Mat & Scattered Wooden Blocks -->
        <ellipse cx="600" cy="575" rx="340" ry="62" fill="#e7d6be" opacity="0.85"/>
        <rect x="330" y="545" width="32" height="32" rx="4" fill="#d86c57"/>
        <rect x="368" y="555" width="28" height="28" rx="4" fill="#e6b85c"/>
        <rect x="835" y="548" width="30" height="30" rx="4" fill="#5c8cb5"/>
      </svg>
    `,

    hk_mtr: () => `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mtr-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e9edf0"/>
            <stop offset="100%" stop-color="#cfd7de"/>
          </linearGradient>
        </defs>
        <!-- MTR Train Cabin Interior -->
        <rect width="1200" height="700" fill="url(#mtr-wall)"/>
        <rect y="535" width="1200" height="165" fill="#7d868e"/>
        <rect y="535" width="1200" height="16" fill="#d9a536"/>

        <!-- Ceiling Light Strips -->
        <rect x="140" y="26" width="920" height="22" rx="11" fill="#ffffff" opacity="0.92"/>

        <!-- Route Map Strip Above Doors -->
        <rect x="355" y="88" width="490" height="48" rx="6" fill="#ffffff" stroke="#9aa5af" stroke-width="3"/>
        <line x1="395" y1="112" x2="805" y2="112" stroke="#d93b3b" stroke-width="7" stroke-linecap="round"/>
        <g fill="#ffffff" stroke="#d93b3b" stroke-width="3">
          <circle cx="415" cy="112" r="7"/><circle cx="490" cy="112" r="7"/>
          <circle cx="565" cy="112" r="7"/><circle cx="640" cy="112" r="7"/>
          <circle cx="715" cy="112" r="7"/><circle cx="785" cy="112" r="7"/>
        </g>

        <!-- Sliding Doors -->
        <rect x="370" y="156" width="224" height="379" rx="6" fill="#bfc8d0" stroke="#7c8791" stroke-width="4"/>
        <rect x="606" y="156" width="224" height="379" rx="6" fill="#bfc8d0" stroke="#7c8791" stroke-width="4"/>
        <!-- Door Windows (Dark Tunnel Blur + Station Tiles) -->
        <rect x="396" y="186" width="172" height="190" rx="14" fill="#2c3e50"/>
        <rect x="632" y="186" width="172" height="190" rx="14" fill="#2c3e50"/>
        <rect x="396" y="255" width="172" height="30" fill="#c94b4b" opacity="0.55"/>
        <rect x="632" y="255" width="172" height="30" fill="#c94b4b" opacity="0.55"/>

        <!-- Stainless Steel Benches (Left & Right) -->
        <rect x="20" y="395" width="320" height="32" rx="10" fill="#9ea8b2"/>
        <rect x="20" y="424" width="320" height="110" fill="#87929c"/>
        <rect x="860" y="395" width="320" height="32" rx="10" fill="#9ea8b2"/>
        <rect x="860" y="424" width="320" height="110" fill="#87929c"/>
        <!-- Priority Seat Accent -->
        <rect x="240" y="395" width="90" height="32" rx="8" fill="#d97254"/>

        <!-- Overhead Hand Straps & Vertical Pole -->
        <line x1="600" y1="0" x2="600" y2="545" stroke="#a6b0b8" stroke-width="14"/>
        <line x1="0" y1="150" x2="1200" y2="150" stroke="#adb7bf" stroke-width="8"/>
        <g stroke="#5c6670" stroke-width="4" fill="none">
          <line x1="210" y1="150" x2="210" y2="210"/><circle cx="210" cy="226" r="16"/>
          <line x1="305" y1="150" x2="305" y2="210"/><circle cx="305" cy="226" r="16"/>
          <line x1="900" y1="150" x2="900" y2="210"/><circle cx="900" cy="226" r="16"/>
          <line x1="995" y1="150" x2="995" y2="210"/><circle cx="995" cy="226" r="16"/>
        </g>
      </svg>
    `,

    hk_kindergarten: () => `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="kg-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#9ad0ec"/>
            <stop offset="100%" stop-color="#e5f4fb"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="700" fill="url(#kg-sky)"/>
        <!-- Soft Clouds -->
        <g fill="#ffffff" opacity="0.88">
          <ellipse cx="220" cy="110" rx="75" ry="28"/><ellipse cx="265" cy="100" rx="52" ry="26"/>
          <ellipse cx="950" cy="95" rx="80" ry="30"/><ellipse cx="905" cy="108" rx="55" ry="22"/>
        </g>

        <!-- Background HK Tower Behind School -->
        <rect x="880" y="65" width="160" height="360" fill="#d9e0e5"/>
        <rect x="85" y="110" width="140" height="315" fill="#dfe5e9"/>

        <!-- Kindergarten Entrance Facade -->
        <rect x="190" y="185" width="820" height="340" rx="14" fill="#fff8eb" stroke="#e4cfb2" stroke-width="5"/>
        <!-- Colourful Awning -->
        <path d="M170 215 L1030 215 L1005 268 L195 268 Z" fill="#e67e5f"/>
        <rect x="330" y="215" width="110" height="53" fill="#f2c464"/>
        <rect x="550" y="215" width="110" height="53" fill="#6db58b"/>
        <rect x="770" y="215" width="110" height="53" fill="#659ec7"/>

        <!-- School Signboard -->
        <rect x="385" y="138" width="430" height="56" rx="28" fill="#ffffff" stroke="#e67e5f" stroke-width="4"/>
        <text x="600" y="174" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="#4b5563">SUNSHINE KINDERGARTEN</text>

        <!-- Entrance Doors & Kids Artwork Windows -->
        <rect x="490" y="305" width="220" height="220" rx="8" fill="#bfe3f2" stroke="#7ea9bc" stroke-width="6"/>
        <line x1="600" y1="305" x2="600" y2="525" stroke="#7ea9bc" stroke-width="5"/>
        <rect x="245" y="320" width="190" height="130" rx="8" fill="#d8eff8" stroke="#c8b89f" stroke-width="5"/>
        <rect x="765" y="320" width="190" height="130" rx="8" fill="#d8eff8" stroke="#c8b89f" stroke-width="5"/>
        <!-- Paper Stars in Windows -->
        <circle cx="300" cy="365" r="14" fill="#f4c259"/>
        <circle cx="355" cy="385" r="12" fill="#e77e65"/>
        <circle cx="835" cy="370" r="14" fill="#77bc8d"/>
        <circle cx="895" cy="382" r="12" fill="#f4c259"/>

        <!-- Courtyard Pavement -->
        <rect y="520" width="1200" height="180" fill="#d8cfc3"/>
        <rect y="520" width="1200" height="14" fill="#c2b7a8"/>
      </svg>
    `,

    hk_cha_chaan_teng: () => `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <!-- Classic HK Cha Chaan Teng Interior -->
        <rect width="1200" height="700" fill="#f5ead6"/>
        <!-- Retro Green Tile Lower Wall -->
        <rect y="365" width="1200" height="175" fill="#4c8c78"/>
        <line x1="0" y1="365" x2="1200" y2="365" stroke="#d4a24c" stroke-width="8"/>
        <!-- Floor -->
        <rect y="540" width="1200" height="160" fill="#dcd3c1"/>

        <!-- Wall Menu Boards (Classic HK Colour Strips) -->
        <rect x="110" y="95" width="270" height="215" rx="6" fill="#fffdf7" stroke="#b98a52" stroke-width="6"/>
        <rect x="128" y="116" width="234" height="32" fill="#c94a3f"/>
        <rect x="128" y="160" width="175" height="14" rx="4" fill="#d9c6a5"/>
        <rect x="128" y="188" width="210" height="14" rx="4" fill="#d9c6a5"/>
        <rect x="128" y="216" width="160" height="14" rx="4" fill="#d9c6a5"/>
        <rect x="128" y="244" width="195" height="14" rx="4" fill="#d9c6a5"/>

        <rect x="820" y="95" width="270" height="215" rx="6" fill="#fffdf7" stroke="#b98a52" stroke-width="6"/>
        <rect x="838" y="116" width="234" height="32" fill="#3b7a68"/>
        <rect x="838" y="160" width="185" height="14" rx="4" fill="#d9c6a5"/>
        <rect x="838" y="188" width="160" height="14" rx="4" fill="#d9c6a5"/>
        <rect x="838" y="216" width="205" height="14" rx="4" fill="#d9c6a5"/>

        <!-- Vintage Wall Clock & Mirror Panel -->
        <circle cx="600" cy="145" r="46" fill="#fffdf7" stroke="#5d4f43" stroke-width="6"/>
        <line x1="600" y1="145" x2="600" y2="118" stroke="#5d4f43" stroke-width="4" stroke-linecap="round"/>
        <line x1="600" y1="145" x2="622" y2="155" stroke="#c94a3f" stroke-width="3" stroke-linecap="round"/>

        <!-- Iconic Booth Seats (卡位) -->
        <rect x="40" y="385" width="245" height="225" rx="18" fill="#a84438"/>
        <rect x="915" y="385" width="245" height="225" rx="18" fill="#a84438"/>
        <!-- Formica Table in Foreground -->
        <rect x="270" y="485" width="660" height="36" rx="10" fill="#f7f1e3" stroke="#cbbba0" stroke-width="4"/>
        <!-- Milk Tea Cup & Pineapple Bun Silhouette -->
        <rect x="330" y="446" width="44" height="39" rx="6" fill="#ffffff" stroke="#7d6e63" stroke-width="3"/>
        <ellipse cx="835" cy="472" rx="36" ry="18" fill="#d9973e"/>
      </svg>
    `,

    hk_park: () => `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pk-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#84c5e8"/>
            <stop offset="100%" stop-color="#e3f4ec"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="700" fill="url(#pk-sky)"/>

        <!-- Distant Lion Rock / Green Hills & Estate Towers -->
        <path d="M0 360 Q280 210 560 315 T1200 280 L1200 460 L0 460 Z" fill="#89b597"/>
        <g fill="#ced8df" opacity="0.82">
          <rect x="130" y="135" width="90" height="260"/>
          <rect x="240" y="170" width="76" height="225"/>
          <rect x="930" y="120" width="105" height="280"/>
          <rect x="1050" y="165" width="84" height="235"/>
        </g>

        <!-- Lush Banyan Trees -->
        <g fill="#4f8f63">
          <circle cx="145" cy="365" r="105"/>
          <circle cx="250" cy="390" r="85"/>
          <circle cx="1045" cy="370" r="115"/>
          <circle cx="935" cy="400" r="80"/>
        </g>

        <!-- Soft Rubber Playground Mat -->
        <rect y="470" width="1200" height="230" fill="#d6b994"/>
        <ellipse cx="600" cy="565" rx="460" ry="75" fill="#e59a6a" opacity="0.55"/>

        <!-- Playground Slide Structure (Background Right) -->
        <rect x="780" y="345" width="18" height="145" fill="#4f7ea8"/>
        <rect x="865" y="345" width="18" height="145" fill="#4f7ea8"/>
        <rect x="772" y="335" width="120" height="24" rx="8" fill="#e8b84b"/>
        <path d="M780 370 Q715 410 685 488 L715 488 Q742 425 798 386 Z" fill="#e36d57"/>
      </svg>
    `,

    hk_typhoon_window: () => `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="ty-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3b4c5e"/>
            <stop offset="100%" stop-color="#6b7f91"/>
          </linearGradient>
        </defs>
        <!-- Dim Cozy Indoor Wall -->
        <rect width="1200" height="700" fill="#c9c2b8"/>
        <rect y="510" width="1200" height="190" fill="#9c8974"/>

        <!-- Rainy Window with Iconic HK Typhoon X-Tape -->
        <rect x="260" y="65" width="680" height="360" rx="8" fill="url(#ty-sky)" stroke="#4c4743" stroke-width="12"/>
        <!-- Rain Streaks -->
        <g stroke="#c7d8e6" stroke-width="2.5" opacity="0.55" stroke-linecap="round">
          <line x1="330" y1="90" x2="300" y2="180"/><line x1="420" y1="110" x2="385" y2="215"/>
          <line x1="540" y1="85" x2="500" y2="195"/><line x1="680" y1="100" x2="645" y2="205"/>
          <line x1="810" y1="95" x2="770" y2="210"/><line x1="890" y1="140" x2="855" y2="245"/>
          <line x1="470" y1="240" x2="430" y2="355"/><line x1="740" y1="250" x2="700" y2="365"/>
        </g>
        <!-- Masking Tape Crosses on Window Panes -->
        <g stroke="#f0e7d5" stroke-width="10" opacity="0.72">
          <line x1="295" y1="95" x2="570" y2="395"/>
          <line x1="570" y1="95" x2="295" y2="395"/>
          <line x1="630" y1="95" x2="905" y2="395"/>
          <line x1="905" y1="95" x2="630" y2="395"/>
        </g>
        <line x1="600" y1="65" x2="600" y2="425" stroke="#4c4743" stroke-width="10"/>

        <!-- Warm Floor Lamp Glow -->
        <circle cx="140" cy="240" r="130" fill="#f5cb78" opacity="0.22"/>
        <rect x="132" y="255" width="14" height="275" fill="#6b5b4e"/>
        <path d="M90 260 L190 260 L170 190 L110 190 Z" fill="#f4d799"/>
      </svg>
    `,

    hk_bedroom: () => `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="br-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#373c58"/>
            <stop offset="100%" stop-color="#4e526f"/>
          </linearGradient>
        </defs>
        <!-- Quiet Nighttime HK Bedroom -->
        <rect width="1200" height="700" fill="url(#br-wall)"/>
        <rect y="520" width="1200" height="180" fill="#5e534b"/>

        <!-- Night Window with Distant City Lights -->
        <rect x="740" y="90" width="320" height="240" rx="8" fill="#1e243b" stroke="#6d697a" stroke-width="8"/>
        <g fill="#ffd98a" opacity="0.85">
          <rect x="780" y="210" width="8" height="10"/><rect x="798" y="230" width="8" height="10"/>
          <rect x="850" y="185" width="8" height="10"/><rect x="875" y="215" width="8" height="10"/>
          <rect x="945" y="195" width="8" height="10"/><rect x="985" y="245" width="8" height="10"/>
        </g>
        <circle cx="985" cy="140" r="20" fill="#f7e3a8"/>

        <!-- Warm Bedside Nightlight Glow -->
        <circle cx="240" cy="360" r="175" fill="#f5c97a" opacity="0.18"/>
        <rect x="190" y="375" width="100" height="145" rx="6" fill="#7c6352"/>
        <ellipse cx="240" cy="355" rx="30" ry="24" fill="#ffe5a3"/>

        <!-- Cozy Child Bed with Pastel Quilt -->
        <rect x="330" y="385" width="540" height="145" rx="14" fill="#8b6f5c"/>
        <rect x="350" y="368" width="500" height="105" rx="14" fill="#d9cbb8"/>
        <rect x="365" y="346" width="140" height="52" rx="18" fill="#f4efe6"/>
        <!-- Star Stickers on Wall -->
        <g fill="#f5d78e" opacity="0.7">
          <circle cx="430" cy="175" r="5"/><circle cx="485" cy="145" r="4"/>
          <circle cx="555" cy="190" r="6"/><circle cx="620" cy="150" r="4"/>
        </g>
      </svg>
    `,

    hk_learning_center: () => `
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <!-- Bright HK Tutorial / P1 Interview Prep Center -->
        <rect width="1200" height="700" fill="#f2f4f7"/>
        <rect y="515" width="1200" height="185" fill="#d7cfc2"/>

        <!-- Glass Partition Corridor -->
        <rect x="80" y="110" width="300" height="390" rx="6" fill="#dceaf4" stroke="#b6c6d4" stroke-width="5"/>
        <rect x="820" y="110" width="300" height="390" rx="6" fill="#dceaf4" stroke="#b6c6d4" stroke-width="5"/>

        <!-- Whiteboard & Alphabet / Chinese Poster -->
        <rect x="425" y="115" width="350" height="215" rx="8" fill="#ffffff" stroke="#9aa7b4" stroke-width="6"/>
        <text x="600" y="175" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="#4f6f8f">A B C • 1 2 3</text>
        <line x1="470" y1="212" x2="730" y2="212" stroke="#dce3ea" stroke-width="6" stroke-linecap="round"/>
        <line x1="495" y1="248" x2="705" y2="248" stroke="#dce3ea" stroke-width="6" stroke-linecap="round"/>

        <!-- Star Reward Chart -->
        <rect x="465" y="275" width="270" height="34" rx="17" fill="#fef5e1"/>
        <circle cx="510" cy="292" r="8" fill="#ebb544"/>
        <circle cx="555" cy="292" r="8" fill="#ebb544"/>
        <circle cx="600" cy="292" r="8" fill="#ebb544"/>
        <circle cx="645" cy="292" r="8" fill="#d9d2c5"/>
        <circle cx="690" cy="292" r="8" fill="#d9d2c5"/>

        <!-- Study Desk -->
        <rect x="410" y="455" width="380" height="24" rx="6" fill="#cfa87c"/>
        <rect x="435" y="479" width="16" height="75" fill="#9a7d5c"/>
        <rect x="749" y="479" width="16" height="75" fill="#9a7d5c"/>
      </svg>
    `
  };

  /**
   * ------------------------------------------------------------------------
   * EXPRESSIVE CHILD PORTRAIT GENERATOR (Evolves across K1 / K2 / K3)
   * ------------------------------------------------------------------------
   */
  function getFaceFeatures(expression) {
    const eyes = {
      neutral: `
        <circle cx="132" cy="148" r="9" fill="#2d2320"/>
        <circle cx="135" cy="145" r="3" fill="#ffffff"/>
        <circle cx="188" cy="148" r="9" fill="#2d2320"/>
        <circle cx="191" cy="145" r="3" fill="#ffffff"/>
        <path d="M120 132 Q132 128 144 132" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M176 132 Q188 128 200 132" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      `,
      happy: `
        <path d="M120 150 Q132 138 144 150" stroke="#2d2320" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M176 150 Q188 138 200 150" stroke="#2d2320" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M120 130 Q132 124 144 130" stroke="#3c2d26" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M176 130 Q188 124 200 130" stroke="#3c2d26" stroke-width="3" fill="none" stroke-linecap="round"/>
      `,
      excited: `
        <circle cx="132" cy="147" r="10.5" fill="#2d2320"/>
        <circle cx="136" cy="143" r="4" fill="#ffffff"/>
        <circle cx="128" cy="151" r="2" fill="#ffffff"/>
        <circle cx="188" cy="147" r="10.5" fill="#2d2320"/>
        <circle cx="192" cy="143" r="4" fill="#ffffff"/>
        <circle cx="184" cy="151" r="2" fill="#ffffff"/>
        <path d="M118 126 Q132 119 145 126" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M175 126 Q188 119 202 126" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      `,
      sad: `
        <circle cx="132" cy="150" r="8.5" fill="#2d2320"/>
        <circle cx="135" cy="147" r="3" fill="#ffffff"/>
        <circle cx="188" cy="150" r="8.5" fill="#2d2320"/>
        <circle cx="191" cy="147" r="3" fill="#ffffff"/>
        <path d="M118 136 Q132 130 144 126" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M176 126 Q188 130 202 136" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      `,
      crying: `
        <path d="M120 149 Q132 157 144 149" stroke="#2d2320" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M176 149 Q188 157 200 149" stroke="#2d2320" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M118 137 Q132 131 144 125" stroke="#3c2d26" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <path d="M176 125 Q188 131 202 137" stroke="#3c2d26" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <path d="M124 157 Q119 175 125 184 Q131 175 124 157 Z" fill="#82c4e8" opacity="0.88"/>
        <path d="M196 157 Q191 175 197 184 Q203 175 196 157 Z" fill="#82c4e8" opacity="0.88"/>
      `,
      angry: `
        <circle cx="132" cy="149" r="8.5" fill="#2d2320"/>
        <circle cx="135" cy="146" r="2.5" fill="#ffffff"/>
        <circle cx="188" cy="149" r="8.5" fill="#2d2320"/>
        <circle cx="191" cy="146" r="2.5" fill="#ffffff"/>
        <path d="M118 127 L145 137" stroke="#3c2d26" stroke-width="4" stroke-linecap="round"/>
        <path d="M202 127 L175 137" stroke="#3c2d26" stroke-width="4" stroke-linecap="round"/>
      `,
      shy: `
        <circle cx="128" cy="150" r="8.5" fill="#2d2320"/>
        <circle cx="131" cy="147" r="2.8" fill="#ffffff"/>
        <circle cx="184" cy="150" r="8.5" fill="#2d2320"/>
        <circle cx="187" cy="147" r="2.8" fill="#ffffff"/>
        <path d="M120 133 Q132 129 143 132" stroke="#3c2d26" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M177 132 Q188 129 200 133" stroke="#3c2d26" stroke-width="3" fill="none" stroke-linecap="round"/>
      `,
      anxious: `
        <circle cx="132" cy="149" r="8" fill="#2d2320"/>
        <circle cx="134" cy="146" r="3" fill="#ffffff"/>
        <circle cx="188" cy="149" r="8" fill="#2d2320"/>
        <circle cx="190" cy="146" r="3" fill="#ffffff"/>
        <path d="M118 135 Q131 126 145 129" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M175 129 Q189 126 202 135" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M214 128 Q221 140 214 147 Q207 140 214 128 Z" fill="#82c4e8" opacity="0.8"/>
      `,
      proud: `
        <path d="M120 148 Q132 140 144 148" stroke="#2d2320" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M176 148 Q188 140 200 148" stroke="#2d2320" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M119 128 Q132 122 145 127" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M175 127 Q188 122 201 128" stroke="#3c2d26" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      `,
      tired: `
        <path d="M120 150 Q132 154 144 150" stroke="#2d2320" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M176 150 Q188 154 200 150" stroke="#2d2320" stroke-width="3.8" fill="none" stroke-linecap="round"/>
        <path d="M121 137 Q132 134 143 137" stroke="#3c2d26" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <path d="M177 137 Q188 134 199 137" stroke="#3c2d26" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      `
    };

    const mouths = {
      neutral: `<path d="M148 184 Q160 190 172 184" stroke="#8a4d42" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      happy: `<path d="M144 180 Q160 197 176 180" stroke="#8a4d42" stroke-width="3.8" fill="#e5867d" stroke-linecap="round"/>`,
      excited: `<path d="M142 178 Q160 204 178 178 Z" fill="#d96c6c" stroke="#8a4d42" stroke-width="3.2"/>`,
      sad: `<path d="M147 190 Q160 180 173 190" stroke="#8a4d42" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      crying: `<ellipse cx="160" cy="189" rx="14" ry="11" fill="#cf6666" stroke="#8a4d42" stroke-width="3"/>`,
      angry: `<path d="M146 190 Q160 181 174 190" stroke="#8a4d42" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      shy: `<path d="M151 185 Q160 189 169 185" stroke="#8a4d42" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
      anxious: `<path d="M147 187 Q154 183 160 187 T173 187" stroke="#8a4d42" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
      proud: `<path d="M145 181 Q160 194 176 181" stroke="#8a4d42" stroke-width="3.8" fill="none" stroke-linecap="round"/>`,
      tired: `<ellipse cx="160" cy="187" rx="7" ry="5" fill="#c97d76" opacity="0.85"/>`
    };

    const blushOpacity =
      expression === "shy" || expression === "happy" || expression === "excited" || expression === "crying"
        ? "0.52"
        : "0.26";

    return {
      eyeSvg: eyes[expression] || eyes.neutral,
      mouthSvg: mouths[expression] || mouths.neutral,
      blushOpacity
    };
  }

  /**
   * Render Child Portrait SVG scaled & styled by stage tier (age3 / age4 / age5)
   */
  function renderChildPortrait(expression = "neutral", portraitTier = "age3", viewMode = "parent") {
    const { eyeSvg, mouthSvg, blushOpacity } = getFaceFeatures(expression);

    // Subtle visual maturation across K1 (age3), K2 (age4), and K3 (age5)
    const tierStyles = {
      age3: {
        bodyScale: "translate(0, 14) scale(0.95)",
        headRx: 68,
        headRy: 64,
        shirtColor: "#e8985e",       // Soft apricot K1 tee
        collarSvg: `<ellipse cx="160" cy="232" rx="28" ry="12" fill="#f7e7cf"/>`,
        accessorySvg: `<circle cx="160" cy="276" r="14" fill="#f7e7cf" opacity="0.75"/>`
      },
      age4: {
        bodyScale: "translate(0, 6) scale(0.98)",
        headRx: 65,
        headRy: 64,
        shirtColor: "#6396b8",       // K2 kindergarten polo
        collarSvg: `
          <path d="M132 224 L160 245 L188 224 L178 218 L160 232 L142 218 Z" fill="#ffffff"/>
        `,
        accessorySvg: `
          <rect x="108" y="226" width="12" height="104" rx="5" fill="#d96b52"/>
          <rect x="200" y="226" width="12" height="104" rx="5" fill="#d96b52"/>
        `
      },
      age5: {
        bodyScale: "translate(0, 0) scale(1)",
        headRx: 62,
        headRy: 65,
        shirtColor: "#f7f6f2",       // Crisp K3 / P1-prep uniform shirt + cardigan vest
        collarSvg: `
          <path d="M98 242 Q160 218 222 242 L236 335 L84 335 Z" fill="#3f5d7a"/>
          <path d="M130 225 L160 256 L190 225 L178 218 L160 240 L142 218 Z" fill="#ffffff"/>
          <path d="M155 247 L165 247 L168 274 L160 282 L152 274 Z" fill="#c95b48"/>
        `,
        accessorySvg: `
          <rect x="102" y="230" width="13" height="105" rx="6" fill="#d9a14a"/>
          <rect x="205" y="230" width="13" height="105" rx="6" fill="#d9a14a"/>
        `
      }
    };

    const style = tierStyles[portraitTier] || tierStyles.age3;
    const childViewAura =
      viewMode === "child"
        ? `<circle cx="160" cy="165" r="118" fill="url(#child-aura)" opacity="0.65"/>`
        : "";

    return `
      <svg viewBox="0 0 320 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Child looking ${expression}">
        <defs>
          <radialGradient id="child-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#b5a6ff" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#b5a6ff" stop-opacity="0"/>
          </radialGradient>
        </defs>

        ${childViewAura}

        <g transform="${style.bodyScale}" transform-origin="160 340">
          <!-- Back Hair -->
          <ellipse cx="160" cy="138" rx="76" ry="74" fill="#352822"/>

          <!-- Shoulders & Outfit -->
          <path d="M84 340 L96 242 Q160 214 224 242 L236 340 Z" fill="${style.shirtColor}"/>
          ${style.collarSvg}
          ${style.accessorySvg}

          <!-- Neck -->
          <rect x="145" y="198" width="30" height="32" rx="12" fill="#f6d2b6"/>

          <!-- Ears -->
          <circle cx="92" cy="154" r="14" fill="#f6d2b6"/>
          <circle cx="228" cy="154" r="14" fill="#f6d2b6"/>

          <!-- Head / Face -->
          <ellipse cx="160" cy="148" rx="${style.headRx}" ry="${style.headRy}" fill="#fde0c6"/>

          <!-- Soft Cheeks -->
          <ellipse cx="116" cy="168" rx="14" ry="8" fill="#f08c82" opacity="${blushOpacity}"/>
          <ellipse cx="204" cy="168" rx="14" ry="8" fill="#f08c82" opacity="${blushOpacity}"/>

          <!-- Hair Bangs -->
          <path d="M86 138 Q94 74 160 72 Q226 74 234 138 Q216 112 194 118 Q182 104 160 116 Q138 102 124 118 Q102 112 86 138 Z" fill="#352822"/>
          <!-- Small Hair Ahoge / Tuft -->
          <path d="M160 74 Q166 56 178 62 Q168 68 166 76 Z" fill="#352822"/>

          <!-- Dynamic Eyes & Brows -->
          ${eyeSvg}

          <!-- Tiny Nose -->
          <path d="M158 164 Q160 168 163 164" stroke="#d4a083" stroke-width="2.6" fill="none" stroke-linecap="round"/>

          <!-- Dynamic Mouth -->
          ${mouthSvg}
        </g>
      </svg>
    `;
  }

  /**
   * Render Scene Background SVG by key (with graceful fallback)
   */
  function renderBackground(sceneKey = "hk_living_room") {
    const renderer = BACKGROUNDS[sceneKey] || BACKGROUNDS.hk_living_room;
    return renderer();
  }

  return {
    renderBackground,
    renderChildPortrait
  };
})();