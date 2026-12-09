import React from 'react';

interface AnimalIllustrationProps {
  valueKey: string;
  isActive: boolean;
}

/**
 * Hand-crafted Nordic storybook Illustrator-style cute animal SVGs
 * for each of the 5 KF Bangkok Core Values.
 */
export const CoreValueAnimalIllustration: React.FC<AnimalIllustrationProps> = ({
  valueKey,
  isActive,
}) => {
  switch (valueKey) {
    // 1. CREATIVITY — Cute Artist Fox with Beret & Paintbrush
    case 'creativity':
      return (
        <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="foxBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF4D6" />
              <stop offset="100%" stopColor="#FFE1A8" />
            </linearGradient>
          </defs>
          {/* Soft Illustrator backdrop blob */}
          <circle cx="90" cy="94" r="72" fill="url(#foxBg)" />
          <circle cx="42" cy="46" r="6" fill="#FAA819" opacity="0.45" />
          <circle cx="146" cy="52" r="4.5" fill="#D91C5C" opacity="0.4" />
          <circle cx="140" cy="144" r="5" fill="#2397C8" opacity="0.4" />

          {/* Fluffy Fox Tail (wags when active) */}
          <g className={isActive ? 'animate-tail-wag' : ''}>
            <path
              d="M122 126 C152 124, 162 96, 146 84 C134 76, 120 96, 114 114 Z"
              fill="#F48426"
              stroke="#C95F12"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M146 84 C153 89, 154 99, 147 104 C140 100, 137 94, 140 87 Z"
              fill="#FFFDF9"
            />
          </g>

          {/* Body */}
          <ellipse cx="90" cy="128" rx="34" ry="26" fill="#F48426" stroke="#C95F12" strokeWidth="2.5" />
          <ellipse cx="90" cy="133" rx="20" ry="18" fill="#FFF8EE" />

          {/* Fox Head */}
          <g className={isActive ? 'animate-animal-bounce' : ''}>
            {/* Ears */}
            <path d="M56 76 L50 40 L76 58 Z" fill="#F48426" stroke="#C95F12" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M57 68 L54 48 L70 59 Z" fill="#FFD1A9" />
            <path d="M124 76 L130 40 L104 58 Z" fill="#F48426" stroke="#C95F12" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M123 68 L126 48 L110 59 Z" fill="#FFD1A9" />

            {/* Face base */}
            <ellipse cx="90" cy="84" rx="38" ry="31" fill="#F48426" stroke="#C95F12" strokeWidth="2.5" />
            {/* White cheeks */}
            <path
              d="M53 88 C62 82, 74 90, 90 96 C106 90, 118 82, 127 88 C124 106, 108 115, 90 115 C72 115, 56 106, 53 88 Z"
              fill="#FFFDF9"
            />

            {/* Artist Beret */}
            <path
              d="M64 56 C70 38, 110 36, 120 53 C112 60, 74 62, 64 56 Z"
              fill="#D91C5C"
              stroke="#9E1140"
              strokeWidth="2.2"
            />
            <line x1="92" y1="40" x2="96" y2="33" stroke="#9E1140" strokeWidth="3" strokeLinecap="round" />

            {/* Eyes & rosy cheeks */}
            <circle cx="75" cy="83" r="4.5" fill="#1C2B3A" />
            <circle cx="76.5" cy="81.5" r="1.6" fill="#FFFFFF" />
            <circle cx="105" cy="83" r="4.5" fill="#1C2B3A" />
            <circle cx="106.5" cy="81.5" r="1.6" fill="#FFFFFF" />
            <ellipse cx="66" cy="92" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.65" />
            <ellipse cx="114" cy="92" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.65" />

            {/* Nose & Smile */}
            <ellipse cx="90" cy="92" rx="4.5" ry="3.5" fill="#1C2B3A" />
            <path d="M84 98 Q90 104 96 98" fill="none" stroke="#1C2B3A" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Paintbrush in paw */}
          <g transform={isActive ? 'translate(-4, -6) rotate(-14 55 124)' : 'rotate(0 55 124)'} className="transition-transform duration-300">
            <line x1="46" y1="142" x2="62" y2="108" stroke="#8C5327" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M60 110 C61 100, 70 96, 71 103 C72 109, 66 113, 60 110 Z" fill="#2397C8" />
            <circle cx="66" cy="103" r="2.2" fill="#FAA819" />
          </g>

          {/* Paint palette / sparkles */}
          <circle cx="52" cy="94" r="3.5" fill="#FAA819" className={isActive ? 'animate-ping' : ''} />
          <circle cx="132" cy="64" r="3" fill="#00958C" />
        </svg>
      );

    // 2. QUALITY — Cute Scholar Owl with Glasses & Gold Star
    case 'quality':
      return (
        <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="owlBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E3F5FC" />
              <stop offset="100%" stopColor="#C1E8F7" />
            </linearGradient>
          </defs>
          <circle cx="90" cy="94" r="72" fill="url(#owlBg)" />
          <circle cx="38" cy="64" r="5" fill="#2397C8" opacity="0.35" />
          <circle cx="145" cy="126" r="5.5" fill="#FAA819" opacity="0.45" />

          {/* Owl Feet */}
          <path d="M74 150 L70 158 M76 150 L76 159 M78 150 L82 158" stroke="#FAA819" strokeWidth="3" strokeLinecap="round" />
          <path d="M102 150 L98 158 M104 150 L104 159 M106 150 L110 158" stroke="#FAA819" strokeWidth="3" strokeLinecap="round" />

          <g className={isActive ? 'animate-animal-bounce' : ''}>
            {/* Wings */}
            <ellipse
              cx="48"
              cy="112"
              rx="14"
              ry="26"
              transform={isActive ? 'rotate(24 48 112)' : 'rotate(10 48 112)'}
              fill="#1C538A"
              stroke="#12385E"
              strokeWidth="2.5"
              className="transition-transform duration-300"
            />
            <ellipse
              cx="132"
              cy="112"
              rx="14"
              ry="26"
              transform={isActive ? 'rotate(-24 132 112)' : 'rotate(-10 132 112)'}
              fill="#1C538A"
              stroke="#12385E"
              strokeWidth="2.5"
              className="transition-transform duration-300"
            />

            {/* Owl Body */}
            <ellipse cx="90" cy="106" rx="41" ry="46" fill="#2397C8" stroke="#1C538A" strokeWidth="2.5" />
            {/* Ear tufts */}
            <path d="M58 68 L50 48 L72 59 Z" fill="#1C538A" stroke="#12385E" strokeWidth="2" strokeLinejoin="round" />
            <path d="M122 68 L130 48 L108 59 Z" fill="#1C538A" stroke="#12385E" strokeWidth="2" strokeLinejoin="round" />

            {/* Soft Cream Belly */}
            <ellipse cx="90" cy="122" rx="26" ry="24" fill="#FFFDF9" />
            <path d="M77 116 Q82 121 87 116 M93 116 Q98 121 103 116 M84 126 Q90 131 96 126" fill="none" stroke="#80CCE4" strokeWidth="2.2" strokeLinecap="round" />

            {/* Owl Face Discs + Round Golden Glasses */}
            <circle cx="74" cy="84" r="16" fill="#FFFFFF" stroke="#FAA819" strokeWidth="3.2" />
            <circle cx="106" cy="84" r="16" fill="#FFFFFF" stroke="#FAA819" strokeWidth="3.2" />
            <line x1="90" y1="84" x2="90" y2="84" stroke="#FAA819" strokeWidth="4" />
            <path d="M88 84 L92 84" stroke="#FAA819" strokeWidth="3.2" />

            {/* Eyes */}
            <circle cx="74" cy="84" r="6" fill="#1C2B3A" />
            <circle cx="76" cy="81.5" r="2" fill="#FFFFFF" />
            <circle cx="106" cy="84" r="6" fill="#1C2B3A" />
            <circle cx="108" cy="81.5" r="2" fill="#FFFFFF" />

            {/* Beak */}
            <path d="M85 92 L95 92 L90 101 Z" fill="#FAA819" stroke="#D9820B" strokeWidth="1.8" strokeLinejoin="round" />
          </g>

          {/* Shining Gold Star above head */}
          <path
            d="M90 24 L94 34 L105 34.5 L96.5 41 L99.5 51.5 L90 45.5 L80.5 51.5 L83.5 41 L75 34.5 L86 34 Z"
            fill="#FAA819"
            stroke="#FFFFFF"
            strokeWidth="2"
            className={isActive ? 'animate-pulse' : ''}
          />
        </svg>
      );

    // 3. TRUTH — Cute Nordic Reindeer with Glowing Heart Compass
    case 'truth':
      return (
        <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="deerBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E1F5F3" />
              <stop offset="100%" stopColor="#B8E6E2" />
            </linearGradient>
          </defs>
          <circle cx="90" cy="94" r="72" fill="url(#deerBg)" />
          <circle cx="40" cy="52" r="5" fill="#00958C" opacity="0.35" />
          <circle cx="144" cy="138" r="5" fill="#FAA819" opacity="0.45" />

          {/* Body */}
          <ellipse cx="90" cy="132" rx="33" ry="24" fill="#C48B5C" stroke="#8C5932" strokeWidth="2.5" />
          <ellipse cx="90" cy="136" rx="18" ry="15" fill="#FFF4E6" />

          {/* Teal Nordic Scarf */}
          <path d="M64 114 Q90 125 116 114 Q114 126 90 130 Q66 126 64 114 Z" fill="#00958C" stroke="#006B65" strokeWidth="2" />

          <g className={isActive ? 'animate-animal-bounce' : ''}>
            {/* Cute Rounded Antlers */}
            <path
              d="M70 58 C64 42, 54 34, 46 36 M60 44 C56 36, 58 28, 63 26 M63 50 C52 50, 45 47, 43 43"
              fill="none"
              stroke="#8C5932"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M110 58 C116 42, 126 34, 134 36 M120 44 C124 36, 122 28, 117 26 M117 50 C128 50, 135 47, 137 43"
              fill="none"
              stroke="#8C5932"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Ears */}
            <ellipse cx="52" cy="74" rx="14" ry="8" transform="rotate(-24 52 74)" fill="#C48B5C" stroke="#8C5932" strokeWidth="2.2" className={isActive ? 'animate-ear-wiggle' : ''} />
            <ellipse cx="128" cy="74" rx="14" ry="8" transform="rotate(24 128 74)" fill="#C48B5C" stroke="#8C5932" strokeWidth="2.2" className={isActive ? 'animate-ear-wiggle' : ''} />

            {/* Reindeer Head */}
            <ellipse cx="90" cy="86" rx="34" ry="30" fill="#C48B5C" stroke="#8C5932" strokeWidth="2.5" />
            {/* Cream Snout */}
            <ellipse cx="90" cy="97" rx="19" ry="14" fill="#FFF4E6" />

            {/* Eyes & Cheeks */}
            <circle cx="76" cy="81" r="4.5" fill="#1C2B3A" />
            <circle cx="77.5" cy="79.5" r="1.6" fill="#FFFFFF" />
            <circle cx="104" cy="81" r="4.5" fill="#1C2B3A" />
            <circle cx="105.5" cy="79.5" r="1.6" fill="#FFFFFF" />
            <ellipse cx="66" cy="91" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.6" />
            <ellipse cx="114" cy="91" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.6" />

            {/* Glowing Berry Nose & Smile */}
            <ellipse cx="90" cy="93" rx="6.5" ry="5" fill="#D91C5C" />
            <circle cx="88" cy="91.5" r="1.8" fill="#FFFFFF" opacity="0.8" />
            <path d="M84 102 Q90 107 96 102" fill="none" stroke="#8C5932" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Truth Badge Sparkle on Chest */}
          <circle cx="90" cy="136" r="9" fill="#00958C" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M86 136 L89 139 L95 133" fill="none" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // 4. GOODNESS — Cute Bear Cub Hugging a Warm Heart
    case 'goodness':
      return (
        <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="bearBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE6EE" />
              <stop offset="100%" stopColor="#FFC8DB" />
            </linearGradient>
          </defs>
          <circle cx="90" cy="94" r="72" fill="url(#bearBg)" />
          <circle cx="40" cy="60" r="5" fill="#D91C5C" opacity="0.3" />
          <circle cx="144" cy="56" r="4.5" fill="#FAA819" opacity="0.45" />

          <g className={isActive ? 'animate-animal-bounce' : ''}>
            {/* Bear Ears */}
            <circle cx="58" cy="56" r="14" fill="#A67452" stroke="#734C32" strokeWidth="2.5" />
            <circle cx="58" cy="56" r="7" fill="#F2C8A8" />
            <circle cx="122" cy="56" r="14" fill="#A67452" stroke="#734C32" strokeWidth="2.5" />
            <circle cx="122" cy="56" r="7" fill="#F2C8A8" />

            {/* Bear Body */}
            <ellipse cx="90" cy="128" rx="36" ry="28" fill="#A67452" stroke="#734C32" strokeWidth="2.5" />

            {/* Bear Head */}
            <ellipse cx="90" cy="82" rx="37" ry="31" fill="#A67452" stroke="#734C32" strokeWidth="2.5" />
            <ellipse cx="90" cy="91" rx="16" ry="12" fill="#F7DEC8" />

            {/* Happy Eyes */}
            <circle cx="75" cy="79" r="4.5" fill="#1C2B3A" />
            <circle cx="76.5" cy="77.5" r="1.6" fill="#FFFFFF" />
            <circle cx="105" cy="79" r="4.5" fill="#1C2B3A" />
            <circle cx="106.5" cy="77.5" r="1.6" fill="#FFFFFF" />
            <ellipse cx="64" cy="88" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.7" />
            <ellipse cx="116" cy="88" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.7" />

            {/* Nose & Smile */}
            <ellipse cx="90" cy="88" rx="5" ry="3.5" fill="#4A2F1D" />
            <path d="M84 95 Q90 100 96 95" fill="none" stroke="#4A2F1D" strokeWidth="2.2" strokeLinecap="round" />

            {/* Big Warm Heart Hugged by Paws */}
            <path
              d="M90 148 C90 148, 64 134, 64 119 C64 110, 71 105, 78 105 C83 105, 88 109, 90 113 C92 109, 97 105, 102 105 C109 105, 116 110, 116 119 C116 134, 90 148, 90 148 Z"
              fill="#D91C5C"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              className={isActive ? 'animate-pulse' : ''}
            />

            {/* Hugging Paws */}
            <ellipse cx="64" cy="126" rx="12" ry="9" transform="rotate(-15 64 126)" fill="#A67452" stroke="#734C32" strokeWidth="2.2" />
            <ellipse cx="116" cy="126" rx="12" ry="9" transform="rotate(15 116 126)" fill="#A67452" stroke="#734C32" strokeWidth="2.2" />
          </g>

          {/* Mini floating heart */}
          <path
            d="M132 46 C132 46, 124 41, 124 36.5 C124 34, 126 32, 128.5 32 C130 32, 131.3 33, 132 34.5 C132.7 33, 134 32, 135.5 32 C138 32, 140 34, 140 36.5 C140 41, 132 46, 132 46 Z"
            fill="#D91C5C"
            opacity="0.85"
          />
        </svg>
      );

    // 5. FORGIVENESS — Cute Gentle Bunny under a Pastel Rainbow
    default:
      return (
        <svg viewBox="0 0 180 180" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="bunnyBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E6EEFA" />
              <stop offset="100%" stopColor="#CCDDF6" />
            </linearGradient>
          </defs>
          <circle cx="90" cy="94" r="72" fill="url(#bunnyBg)" />

          {/* Soft Pastel Rainbow Arc behind Bunny (Start Over) */}
          <path d="M40 94 A50 50 0 0 1 140 94" fill="none" stroke="#FAA819" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
          <path d="M48 94 A42 42 0 0 1 132 94" fill="none" stroke="#2397C8" strokeWidth="5.5" strokeLinecap="round" opacity="0.65" />
          <path d="M56 94 A34 34 0 0 1 124 94" fill="none" stroke="#00958C" strokeWidth="5" strokeLinecap="round" opacity="0.6" />

          <g className={isActive ? 'animate-animal-bounce' : ''}>
            {/* Tall Cute Bunny Ears */}
            <g className={isActive ? 'animate-ear-wiggle' : ''}>
              <ellipse cx="73" cy="54" rx="11" ry="26" transform="rotate(-10 73 54)" fill="#FFFFFF" stroke="#8BA5C4" strokeWidth="2.5" />
              <ellipse cx="73" cy="56" rx="5.5" ry="17" transform="rotate(-10 73 56)" fill="#FFC8DB" />
            </g>
            <g className={isActive ? 'animate-ear-wiggle' : ''}>
              <ellipse cx="107" cy="54" rx="11" ry="26" transform="rotate(10 107 54)" fill="#FFFFFF" stroke="#8BA5C4" strokeWidth="2.5" />
              <ellipse cx="107" cy="56" rx="5.5" ry="17" transform="rotate(10 107 56)" fill="#FFC8DB" />
            </g>

            {/* Bunny Body */}
            <ellipse cx="90" cy="134" rx="31" ry="24" fill="#FFFFFF" stroke="#8BA5C4" strokeWidth="2.5" />
            {/* Cute Ribbon Bow */}
            <path d="M81 116 L90 121 L81 126 Z M99 116 L90 121 L99 126 Z" fill="#1C538A" />
            <circle cx="90" cy="121" r="3.5" fill="#FAA819" />

            {/* Bunny Head */}
            <ellipse cx="90" cy="94" rx="35" ry="29" fill="#FFFFFF" stroke="#8BA5C4" strokeWidth="2.5" />

            {/* Eyes & Cheeks */}
            <circle cx="76" cy="91" r="4.5" fill="#1C2B3A" />
            <circle cx="77.5" cy="89.5" r="1.6" fill="#FFFFFF" />
            <circle cx="104" cy="91" r="4.5" fill="#1C2B3A" />
            <circle cx="105.5" cy="89.5" r="1.6" fill="#FFFFFF" />
            <ellipse cx="66" cy="99" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.65" />
            <ellipse cx="114" cy="99" rx="6" ry="3.5" fill="#FF8FA3" opacity="0.65" />

            {/* Pink Nose & Gentle Smile */}
            <path d="M86 98 L94 98 L90 103 Z" fill="#FF8FA3" />
            <path d="M84 106 Q87 110 90 106 Q93 110 96 106" fill="none" stroke="#1C2B3A" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
};
