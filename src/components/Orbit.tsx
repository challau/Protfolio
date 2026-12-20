import './orbit.css'

// The joints share a 200 × 260 coordinate system with their CSS pivots.
export function Orbit() {
  return (
    <svg className="orbit" viewBox="0 0 200 260" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="shell" cx=".32" cy=".16" r=".88" fx=".23" fy=".09">
          <stop stopColor="#fff" />
          <stop offset=".32" stopColor="#f2f8ff" />
          <stop offset=".61" stopColor="#d0e2f6" />
          <stop offset=".85" stopColor="#8aa6ce" />
          <stop offset=".94" stopColor="#607ca6" />
          <stop offset="1" stopColor="#afdfff" />
        </radialGradient>
        <linearGradient id="metal" x2=".9" y2=".4">
          <stop stopColor="#718db9" />
          <stop offset=".19" stopColor="#e1efff" />
          <stop offset=".36" stopColor="white" />
          <stop offset=".69" stopColor="#bdd8f7" />
          <stop offset=".92" stopColor="#5976a5" />
          <stop offset="1" stopColor="#83bcfc" />
        </linearGradient>
        <radialGradient id="joint" cx=".32" cy=".14" r=".84">
          <stop stopColor="#667792" />
          <stop offset=".35" stopColor="#1c263b" />
          <stop offset=".75" stopColor="#020614" />
          <stop offset=".94" stopColor="#13213c" />
          <stop offset="1" stopColor="#4778b8" />
        </radialGradient>
        <linearGradient id="glass" x1=".27" y1="0" x2=".56" y2="1">
          <stop stopColor="#435472" />
          <stop offset=".35" stopColor="#0c1528" />
          <stop offset=".8" stopColor="#010612" />
          <stop offset="1" stopColor="#142641" />
        </linearGradient>
        <radialGradient id="lamp">
          <stop stopColor="#fff" />
          <stop offset=".32" stopColor="#d2ffff" />
          <stop offset=".56" stopColor="#46e8ff" />
          <stop offset=".8" stopColor="#009dff" />
          <stop offset="1" stopColor="#0048e7" />
        </radialGradient>
        <radialGradient id="bloom">
          <stop stopColor="#2deaff" />
          <stop offset=".49" stopColor="#007aff" stopOpacity=".7" />
          <stop offset="1" stopColor="#0049ff" stopOpacity="0" />
        </radialGradient>
        <g id="lens">
          <ellipse rx="27" ry="31" fill="url(#bloom)" />
          <ellipse rx="13" ry="16" fill="url(#lamp)" stroke="#007dff" />
          <ellipse rx="7" ry="10" fill="#eaffff" />
          <ellipse cx="-6" cy="-9" rx="3" ry="3.6" fill="white" />
        </g>
        <g id="boot">
          <rect x="-11" y="-7" width="22" height="30" rx="9" fill="url(#joint)" />
          <path d="M-15 9Q0 0 15 9L14 21Q0 27-15 21Z" fill="url(#metal)" />
          <ellipse cy="28" rx="21" ry="11" fill="url(#joint)" />
          <path d="M-21 27Q-21 12-3 12Q14 12 20 28Q4 39-21 30Z" fill="url(#shell)" />
          <path d="M-17 32Q-5 36 12 32" fill="none" stroke="#4ee8ff" strokeWidth="2" />
        </g>
      </defs>
      <g className="orbit-frame">
        <g className="orbit-boots">
          <use href="#boot" transform="translate(76 201) rotate(12)" />
          <use href="#boot" transform="translate(119 202) rotate(-13)" />
        </g>
        <ellipse cx="98" cy="195" rx="34" ry="22" fill="url(#joint)" />
        <g className="orbit-arm">
          <path d="M63 158L42 180L39 201" fill="none" stroke="#0d1e3b" strokeWidth="16" />
          <circle cx="58" cy="158" r="16" fill="url(#joint)" />
          <circle cx="43" cy="180" r="12" fill="url(#joint)" />
          <ellipse cx="38" cy="206" rx="12" ry="13" fill="url(#joint)" />
          <path d="M23 198Q25 179 38 176Q52 177 53 200Q39 196 23 202Z" fill="url(#metal)" />
          <path d="M27 202Q36 199 46 201" fill="none" stroke="#44dfff" strokeWidth="2" />
        </g>
        <circle cx="136" cy="159" r="16" fill="url(#joint)" />
        <path d="M141 161L164 177" stroke="#101c33" strokeWidth="17" />
        <path d="M144 155L161 168" stroke="#6681a4" strokeWidth="3" />
        <path
          d="M60 154C63 133 126 130 134 154C146 190 126 208 98 209C69 210 49 186 60 154Z"
          fill="url(#shell)"
          stroke="#b2dbff"
        />
        <path d="M78 146Q99 156 117 145L112 131H83Z" fill="url(#joint)" />
        <path d="M62 186Q83 194 131 190" fill="none" stroke="#38547d" strokeWidth="2" />
        <path d="M66 190Q86 197 129 193" fill="none" stroke="#fff" opacity=".64" />
        <path d="M85 157L105 158L99 178H91Z" fill="url(#glass)" stroke="#6181ac" />
        <circle className="orbit-core" cx="95" cy="166" r="15" fill="url(#bloom)" />
        <circle cx="95" cy="166" r="4" fill="#baffff" />
        <g className="orbit-wave">
          <circle cx="164" cy="177" r="12" fill="url(#joint)" />
          <path d="M164 175L178 138" stroke="#081021" strokeWidth="14" />
          <path d="M151 166Q152 154 163 141Q176 139 189 151Q185 171 172 176Z" fill="url(#metal)" />
          <path d="M164 141Q177 140 188 150" fill="none" stroke="#1fdcff" strokeWidth="3" />
          <g stroke="url(#joint)" strokeWidth="7.5" strokeLinecap="round">
            <path d="M175 128L172 117" />
            <path d="M181 128L182 113" />
            <path d="M187 130L192 119" />
            <path d="M173 135L164 129" />
          </g>
          <ellipse cx="180" cy="133" rx="13" ry="12" fill="url(#joint)" />
          <path d="M173 137Q181 141 187 135" stroke="#6586b1" strokeWidth="2" fill="none" />
        </g>
        <g className="orbit-head">
          <path
            d="M18 79C18 35 48 8 97 8C145 8 179 38 177 82C175 124 141 143 95 142C52 141 18 120 18 79Z"
            fill="url(#shell)"
            stroke="#ceeaff"
            strokeWidth="1.5"
          />
          <path d="M27 57C39 28 65 16 102 15C68 24 59 33 48 53Z" fill="white" opacity=".82" />
          <path d="M52 124Q97 149 149 119Q111 150 52 124" fill="#cce9ff" opacity=".65" />
          <ellipse cx="168" cy="84" rx="18" ry="33" fill="url(#joint)" />
          <ellipse cx="173" cy="84" rx="13" ry="26" fill="url(#metal)" />
          <ellipse cx="175" cy="84" rx="10" ry="22" fill="url(#joint)" />
          <ellipse cx="176" cy="84" rx="5" ry="14" fill="#1d4c9b" stroke="#30ccff" strokeWidth="2" />
          <g stroke="#162640" strokeWidth="2" fill="url(#glass)">
            <path d="M26 48C42 40 66 74 68 95Q68 105 59 105C32 106 20 101 19 87Q16 64 26 48Z" />
            <path d="M88 94C93 59 131 25 151 48Q164 66 153 95Q149 108 101 106Q85 106 88 94Z" />
          </g>
          <path
            d="M30 52Q36 48 50 64L29 72Z M105 65Q126 38 143 48L147 57Z"
            fill="#98c4fa"
            opacity=".24"
          />
          <path
            d="M93 103Q132 108 149 98M27 99Q47 105 62 102"
            stroke="#688cb7"
            strokeWidth="1.5"
            fill="none"
          />
          <g className="orbit-eyes">
            <use href="#lens" transform="translate(46 82) scale(.86 .96)" />
            <use href="#lens" transform="translate(118 81)" />
          </g>
          <path
            d="M67 115Q79 127 94 114"
            stroke="#11223f"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M71 120Q81 127 91 119" stroke="white" strokeWidth="1.5" fill="none" opacity=".8" />
        </g>
      </g>
    </svg>
  )
}
