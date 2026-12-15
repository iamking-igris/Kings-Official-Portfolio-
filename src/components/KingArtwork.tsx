"use client";

import { useId } from "react";

// Each copy carries its own light and material definitions, even when downloaded.
function usePaint() {
  const id = "lk" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return { id, paint: (name: string) => "url(#" + id + name + ")" };
}

function Gold({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={id + "gold"} x1="0" x2="1" y1=".3" y2=".48">
        {[
          "#cf7315",
          "#ffb824",
          "#fff399",
          "#ffcc32",
          "#f09a11",
          "#ffe963",
          "#c46312",
        ].map((color, i) => (
          <stop key={i} offset={i / 6} stopColor={color} />
        ))}
      </linearGradient>
      <linearGradient id={id + "brim"} x2="0" y2="1">
        <stop stopColor="#fff7b0" />
        <stop offset=".32" stopColor="#ffdc45" />
        <stop offset="1" stopColor="#ed8e0c" />
      </linearGradient>
      <radialGradient id={id + "ball"} cx=".34" cy=".28" r=".72">
        <stop stopColor="#fffce3" />
        <stop offset=".4" stopColor="#ffe469" />
        <stop offset=".74" stopColor="#ffbb19" />
        <stop offset="1" stopColor="#ca5a10" />
      </radialGradient>
    </>
  );
}
type Paint = ReturnType<typeof usePaint>["paint"];

function CrownMetal({ paint }: { paint: Paint }) {
  return (
    <g
      stroke="#362037"
      strokeWidth="3.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M12 24 Q58 7 108 24 L102 65 Q59 55 19 65Z" fill="#974114" />
      <path
        d="M18 66 7 19 39 39 60 8 81 39 113 19 102 66 Q60 55 18 66Z"
        fill={paint("gold")}
      />
      <path
        d="m15 29 25 16 19-28M81 45l23-15"
        stroke="#fff8b4"
        strokeWidth="2.4"
        fill="none"
      />
      <path d="M18 62Q58 51 102 62L100 72Q60 62 20 72Z" fill={paint("brim")} />
      <path
        d="M23 64Q56 56 97 64"
        fill="none"
        stroke="#fff4a3"
        strokeWidth="2"
      />
      {[7, 60, 113].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={i === 1 ? 8 : 18}
          r={i === 1 ? 6 : 5}
          fill={paint("ball")}
          strokeWidth="2.4"
        />
      ))}
      <path
        d="M60 28 70 42 60 54 50 42Z"
        fill="#af2449"
        stroke="#944113"
        strokeWidth="1.8"
      />
      <path d="M60 28 70 42H50Z" stroke="none" fill="#ff5c5a" />
      <path d="m59 33-4 7" stroke="#ffdcaa" strokeWidth="2" />
      <path
        className="gold-glint"
        fill="white"
        stroke="none"
        d="M40 34Q41 44 50 45Q41 46 40 56Q39 46 30 45Q39 44 40 34Z"
      />
    </g>
  );
}
export function Crown() {
  const { id, paint } = usePaint();
  return (
    <svg viewBox="-2 -2 124 84" aria-hidden="true">
      <defs>
        <Gold id={id} />
      </defs>
      <CrownMetal paint={paint} />
    </svg>
  );
}

function Materials({ id, color }: { id: string; color: string }) {
  return (
    <defs>
      <Gold id={id} />
      <radialGradient id={id + "skin"} cx=".42" cy=".36" r=".65">
        <stop stopColor="#d58a55" />
        <stop offset=".56" stopColor="#b9623a" />
        <stop offset=".8" stopColor="#964529" />
        <stop offset="1" stopColor="#643023" />
      </radialGradient>
      <radialGradient id={id + "curl"} cx=".36" cy=".2" r=".8">
        <stop stopColor="#564559" />
        <stop offset=".43" stopColor="#342739" />
        <stop offset="1" stopColor="#1c1526" />
      </radialGradient>
      <radialGradient id={id + "iris"} cx=".42" cy=".76" r=".7">
        <stop stopColor="#995131" />
        <stop offset=".6" stopColor="#412433" />
        <stop offset="1" stopColor="#1f1522" />
      </radialGradient>
      <radialGradient id={id + "cheek"}>
        <stop stopColor="#ff8b65" stopOpacity=".85" />
        <stop offset="1" stopColor="#f55c4d" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={id + "sole"} x2="0" y2="1">
        <stop stopColor="white" />
        <stop offset=".52" stopColor="#fff8e7" />
        <stop offset="1" stopColor="#b8acd4" />
      </linearGradient>
      <linearGradient id={id + "lens"} x2=".6" y2="1">
        <stop stopColor="white" stopOpacity=".48" />
        <stop offset=".65" stopColor="#b8eeff" stopOpacity=".04" />
        <stop offset="1" stopColor="#7b89bb" stopOpacity=".3" />
      </linearGradient>
      <linearGradient id={id + "pants"} x1=".15" y1="0" x2=".8" y2="1">
        <stop stopColor="#111026" />
        <stop offset=".5" stopColor="#413956" />
        <stop offset="1" stopColor="#191526" />
      </linearGradient>
      <radialGradient id={id + "fabric"} cx=".35" cy=".32" r=".78">
        <stop stopColor={color} />
        <stop offset=".6" stopColor={color} />
        <stop offset="1" stopColor="#241745" />
      </radialGradient>
      <linearGradient id={id + "light"} x2=".6" y2="1">
        <stop stopColor="#fff" stopOpacity=".58" />
        <stop offset=".55" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#191433" stopOpacity=".31" />
      </linearGradient>
      <radialGradient id={id + "ground"}>
        <stop stopColor="#211436" stopOpacity=".46" />
        <stop offset="1" stopColor="#211436" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Sneakers({ paint, color }: { paint: Paint; color: string }) {
  return (
    <g className="feet">
      <path
        fill={paint("pants")}
        d="M63 195L68 234Q87 240 102 235L109 215 117 234Q136 239 153 232L156 193Z"
      />
      {[false, true].map((mirror) => (
        <g
          key={String(mirror)}
          transform={mirror ? "translate(220 0) scale(-1 1)" : undefined}
        >
          <path
            d="M65 216Q77 223 91 221"
            fill="none"
            stroke="#665979"
            strokeWidth="2"
          />
          <path
            d="M64 227C43 225 35 238 40 246Q42 251 66 251L97 249Q105 248 101 237L97 226Q78 221 64 227Z"
            fill={paint("sole")}
          />
          <path
            d="M55 229Q75 216 96 225L99 238 74 240Q68 228 55 229Z"
            fill={color}
            strokeWidth="2"
          />
          <path
            d="M42 241Q67 245 100 240"
            stroke="#463250"
            strokeWidth="2"
            fill="none"
          />
          <path d="m72 226 5 6m5-7 5 6" stroke="#fff" strokeWidth="3" />
        </g>
      ))}
    </g>
  );
}
// The wrist pivots above the cuff, in front of the ear. Mirror it for a high five.
function Wave({ paint }: { paint: Paint }) {
  return (
    <g className="arm">
      <path
        d="M23 162Q13 157 11 146L6 134Q5 129 9 128Q12 127 18 137L14 121Q13 116 17 115Q21 114 25 131L25 116Q25 110 30 111Q34 111 34 131L38 118Q40 113 44 115Q48 116 45 125L41 141Q48 133 54 137Q58 141 50 147L43 158Z"
        fill={paint("skin")}
        strokeWidth="2.7"
      />
      <path
        d="M43 139Q34 138 31 148"
        stroke="#864025"
        strokeWidth="2.2"
        fill="none"
      />
      <path
        d="M18 159Q32 150 46 151L51 162Q34 165 22 171Z"
        fill={paint("fabric")}
        strokeWidth="2.5"
      />
      <path
        d="M23 160Q31 155 39 155"
        stroke="white"
        opacity=".38"
        strokeWidth="2"
        fill="none"
      />
    </g>
  );
}
function Sleeve({ paint, raised }: { paint: Paint; raised: boolean }) {
  return raised ? (
    <g>
      <path
        d="M76 150Q56 156 53 162L46 155 19 165C25 197 49 203 71 184Z"
        fill={paint("fabric")}
      />
      <path
        d="M49 163Q53 176 58 177"
        stroke="white"
        opacity=".25"
        fill="none"
      />
    </g>
  ) : (
    <g>
      <path
        d="M66 190C83 208 56 222 43 207Q31 190 49 183Z"
        fill={paint("skin")}
      />
      <path
        d="M86 142Q53 140 39 182L41 194 64 200 81 184Z"
        fill={paint("fabric")}
      />
      <path d="m63 191-23-8" stroke="#221b40" strokeWidth="2" />
    </g>
  );
}
function Hoodie({ paint }: { paint: Paint }) {
  const body =
    "M67 148Q45 131 76 123L139 123Q169 123 153 153Q168 174 161 195L158 207Q109 220 63 207L58 195Q51 174 67 148Z";
  return (
    <>
      <path d={body} fill={paint("fabric")} />
      <path d={body} fill={paint("light")} stroke="none" />
      <path
        d="M61 197Q108 207 159 197"
        stroke="#191833"
        opacity=".54"
        fill="none"
        strokeWidth="2"
      />
      <path
        d="M69 153Q104 176 150 153L156 146H63Z"
        fill="#15103d"
        opacity=".45"
        stroke="none"
      />
      <path
        d="M76 181Q70 188 71 194M144 181Q150 188 149 194"
        fill="none"
        stroke="#130c36"
        strokeWidth="2.8"
        opacity=".55"
      />
      <path
        d="M87 159 85 178M133 159 135 178"
        stroke="#211434"
        strokeWidth="4"
        opacity=".45"
      />
      <path
        d="M86 159 84 176M132 159 134 176"
        stroke="#fff2d4"
        strokeWidth="2.8"
      />
      <path
        d="m97 190 1-14 10 13 8-13 9 14m-13-5h9m-22 5 8-13 3 4"
        stroke="#fffdf0"
        strokeWidth="2.5"
        fill="none"
      />
    </>
  );
}
const curls = [
  [51, 85, 15],
  [169, 84, 16],
  [50, 66, 19],
  [169, 65, 18],
  [65, 51, 20],
  [150, 48, 23],
  [84, 44, 21],
  [111, 39, 23],
  [132, 40, 21],
  [68, 68, 16],
  [151, 69, 17],
  [130, 70, 14],
  [89, 69, 16],
  [109, 64, 16],
];
function Head({
  paint,
  glasses,
  sleep,
  crown,
  happy,
}: {
  paint: Paint;
  glasses: boolean;
  sleep: boolean;
  crown: boolean;
  happy: boolean;
}) {
  return (
    <g className="head">
      {[41, 179].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="114" rx="14" ry="16" fill={paint("skin")} />
          <ellipse cx={x} cy="115" rx="6" ry="8" fill="#743127" stroke="none" />
        </g>
      ))}
      <path
        fill={paint("skin")}
        d="M44 100Q41 55 110 52Q180 52 176 101L176 116C176 145 145 158 110 158S43 145 44 116Z"
      />
      <path
        d="M48 112Q42 134 77 146"
        stroke="#ffb479"
        opacity=".38"
        fill="none"
        strokeWidth="2.6"
      />
      <path
        d="M48 105Q53 103 60 87Q68 93 78 86Q90 94 101 82Q113 89 123 85Q132 96 145 88Q159 99 165 87L175 112V61H46Z"
        fill="#5e241b"
        stroke="none"
        opacity=".43"
      />
      <path fill="#211928" d="M47 108Q6 33 106 26Q202 23 175 107L162 78H60Z" />
      <g stroke="none">
        {curls.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} fill={paint("curl")} />
        ))}
      </g>
      <path
        d="M42 63q1-8 8-10m9-11q4-6 12-6m-7 27q2-5 8-6m9 11q3-5 8-5m70 0q4 2 5 6"
        stroke="#9f8599"
        strokeWidth="3"
        opacity=".44"
        fill="none"
      />
      <g className="expression">
        {[78, 142].map((x) => (
          <g key={x}>
            <ellipse
              cx={x + (x === 78 ? -9 : 9)}
              cy="127"
              rx="17"
              ry="10"
              fill={paint("cheek")}
              stroke="none"
            />
            <path
              d={"M" + (x - 10) + " 95q10 -7 20 -1"}
              fill="none"
              strokeWidth="4.3"
            />
            {happy && x === 142 && (
              <path
                className="eyelid"
                d="M133 114Q142 106 151 114"
                fill="none"
                opacity="0"
                strokeWidth="4"
              />
            )}
            {sleep ? (
              <path d={"M" + (x - 9) + " 113q9 10 18 0"} fill="none" />
            ) : (
              <g className={x === 142 && happy ? "blink wink" : "blink"}>
                <ellipse
                  cx={x}
                  cy="112"
                  rx="10"
                  ry="13"
                  fill="#fff5da"
                  strokeWidth="1.9"
                />
                <g className="pupil" stroke="none">
                  <ellipse
                    cx={x}
                    cy="112"
                    rx="8.4"
                    ry="11.8"
                    fill={paint("iris")}
                  />
                  <ellipse cx={x} cy="111" rx="6.6" ry="8.8" fill="#180f21" />
                  <circle cx={x - 2.7} cy="106.7" r="3.2" fill="white" />
                  <circle cx={x + 3} cy="115.4" r="1.45" fill="#ffecd5" />
                </g>
              </g>
            )}
          </g>
        ))}
        <path
          d="M106 121Q110 124 114 120"
          stroke="#78331b"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M106 117Q109 115 111 116"
          stroke="#f6ab71"
          strokeWidth="2.4"
          fill="none"
        />
        {sleep ? (
          <ellipse cx="110" cy="136" rx="5" ry="6" fill="#52202a" />
        ) : (
          <g
            transform={happy ? "translate(-11 -34) scale(1.1 1.26)" : undefined}
          >
            <path
              d="M94 131Q110 136 126 130C119 149 101 147 94 131Z"
              fill="#4f1827"
              strokeWidth="2.8"
            />
            <path
              d="M98 133Q110 137 122 132L119 136Q109 140 101 136Z"
              fill="#fff6e8"
              stroke="none"
            />
            <path
              d="M104 141Q111 137 117 141Q111 145 104 141"
              fill="#f46f73"
              stroke="none"
            />
          </g>
        )}
        {glasses && (
          <g fill={paint("lens")} stroke="#151328" strokeWidth="4.8">
            <circle cx="78" cy="112" r="20" />
            <circle cx="142" cy="112" r="20" />
            <path d="M98 110q12-9 24 0M48 107l10 3m104 0 10-3" fill="none" />
            <path
              d="M64 108q2-8 9-10m55 10q2-8 9-10"
              stroke="white"
              opacity=".7"
              strokeWidth="2.4"
              fill="none"
            />
          </g>
        )}
      </g>
      {crown && (
        <g transform="translate(59 7) rotate(-9 47 34) scale(.82)">
          <ellipse
            cx="59"
            cy="67"
            rx="47"
            ry="9"
            fill="#130b20"
            stroke="none"
            opacity=".42"
          />
          <CrownMetal paint={paint} />
        </g>
      )}
    </g>
  );
}

export function Puppet({
  color = "#3254ea",
  glasses = false,
  sleep = false,
  pose = "wave",
  crown = true,
}: {
  color?: string;
  glasses?: boolean;
  sleep?: boolean;
  pose?: "wave" | "sit" | "cheer";
  crown?: boolean;
}) {
  const { id, paint } = usePaint();
  const cheer = pose === "cheer" && !sleep;
  const wave = pose !== "sit" && !sleep;
  const mirror = "translate(220 0) scale(-1 1)";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 260"
      aria-hidden="true"
      className={"puppet " + pose}
      stroke="#21182c"
      strokeWidth="3.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Materials id={id} color={color} />
      <ellipse
        className="ground"
        cx="110"
        cy="248"
        rx="100"
        ry="12"
        fill={paint("ground")}
        stroke="none"
      />
      <g className="figure">
        <Sneakers paint={paint} color={color} />
        <Sleeve paint={paint} raised={wave} />
        <g transform={mirror}>
          <Sleeve paint={paint} raised={cheer} />
        </g>
        <Hoodie paint={paint} />
        <Head
          paint={paint}
          glasses={glasses}
          sleep={sleep}
          crown={crown}
          happy={cheer}
        />
        {wave && <Wave paint={paint} />}
        {cheer && (
          <g transform={mirror}>
            <Wave paint={paint} />
          </g>
        )}
      </g>
    </svg>
  );
}
