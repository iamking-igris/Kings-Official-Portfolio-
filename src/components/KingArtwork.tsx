import type { Mood } from "@/lib/dialogue";
const paper = "#fff9ed";
const ink = "currentColor";
const mirror = "translate(220 0) scale(-1 1)";

// Switch between two pen drawings. The second stays hidden in saved SVGs.
function Line({ first, second }: { first: string; second: string }) {
  return (
    <>
      <path className="pen-a" pathLength="1" d={first} />
      <path className="pen-b" pathLength="1" opacity="0" d={second} />
    </>
  );
}

function CrownMark() {
  return (
    <g fill="#ffbd33" strokeWidth="6">
      <Line
        first="M19 69C17 57 5 19 8 17C12 15 36 40 40 39C46 30 54 7 59 6C63 5 76 35 79 37C84 36 107 14 112 15C113 23 104 58 102 67C76 63 45 64 19 69Z"
        second="M20 68Q5 21 9 16Q12 14 39 38C45 31 55 6 58 7Q61 5 79 38Q108 12 111 16Q113 18 101 68Q63 62 20 68Z"
      />
      <path d="M34 56Q47 53 60 54" fill="none" strokeWidth="4" />
    </g>
  );
}

export function Crown() {
  return (
    <svg
      viewBox="0 0 120 76"
      aria-hidden="true"
      stroke="#191921"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <CrownMark />
    </svg>
  );
}

function Hand() {
  return (
    <g className="arm">
      <g className="sketch-paper" fill={paper} strokeWidth="4.6">
        <Line
          first="M30 163C18 160 9 146 8 133C7 125 15 126 21 138C16 124 15 113 21 113C26 112 28 126 30 132C29 116 32 107 37 110C42 112 38 128 39 134C45 120 54 121 51 131C48 141 54 150 43 160Q38 165 30 163Z"
          second="M29 164Q11 156 8 134C7 127 15 125 21 139C16 123 16 113 21 114Q28 114 30 131C30 113 32 108 38 110Q42 111 39 134C44 120 54 122 51 133C48 142 53 153 42 160Q36 164 29 164Z"
        />
      </g>
      <path
        className="hello-marks"
        strokeWidth="4"
        d="M10 111Q7 109 4 104M18 102L15 92"
      />
    </g>
  );
}

function Arm({ raised, color }: { raised: boolean; color: string }) {
  return raised ? (
    <>
      <path
        d="M83 155Q70 160 61 172L49 153Q43 158 26 164C33 200 58 213 83 190"
        fill={color}
      />
      <Hand />
    </>
  ) : (
    <>
      <path
        className="sketch-paper"
        d="M48 194C35 204 51 221 56 209Q64 210 64 201"
        fill={paper}
      />
      <path d="M86 155Q53 154 41 195L66 204L84 182" fill={color} />
    </>
  );
}

function Hoodie({ color }: { color: string }) {
  return (
    <g>
      <path
        fill={color}
        d="M78 161Q55 149 80 137L137 138Q168 141 144 160C149 173 158 199 151 209C137 214 85 216 69 211C65 203 71 173 78 161Z"
      />
      <path d="M91 155L89 166M132 154L134 164" strokeWidth="3.6" />
      <path
        d="M95 194L98 178L105 190L114 177L115 193M105 195L122 176L129 193M115 188L126 187"
        stroke={color === "#ffc527" ? "#191921" : "#fff9ed"}
        strokeWidth="3.4"
      />
    </g>
  );
}

const eyes = {
  open: "M89 100L89 107M134 99L134 106",
  squint: "M82 104L96 104M127 103L141 103",
  joy: "M82 106Q88 96 96 105M127 105Q134 95 141 105",
  closed: "M82 103Q89 112 96 103M127 102Q134 111 141 102",
  wink: "M89 100L89 107M127 105Q134 95 141 105",
  glance: "M94 100L94 106M139 99L139 105",
  round:
    "M88 98C80 98 82 110 89 110C97 110 96 98 88 98ZM134 97C125 97 127 109 134 109C142 109 141 97 134 97Z",
  cross: "M83 98L95 109M83 109L95 98M128 97L140 108M128 108L140 97",
};
const lips = {
  smile: "M102 123Q112 134 123 120",
  grin: "M101 123Q112 126 123 121C120 136 105 138 101 123Z",
  smirk: "M105 125Q119 128 124 120",
  flat: "M105 125L119 125",
  oh: "M108 126C108 116 117 116 116 125C115 133 107 132 108 126Z",
  frown: "M102 128Q112 119 122 127",
  wobble: "M100 126L106 123L112 127L118 122L123 125",
  small: "M108 124Q112 128 116 123",
  pout: "M107 124L115 121L113 127L119 128",
};
const brows = {
  raised: "M81 84Q89 78 96 83M127 83Q134 77 141 83",
  tilted: "M82 83L96 86M126 82Q135 77 142 82",
  down: "M82 83L95 89M128 88L141 82",
  worried: "M82 87L95 81M128 80L141 86",
};
type Features = [keyof typeof eyes, keyof typeof lips, (keyof typeof brows)?];
const expressions: Record<Mood, Features> = {
  happy: ["open", "smile"],
  curious: ["glance", "small", "tilted"],
  sly: ["wink", "smirk", "tilted"],
  sleepy: ["closed", "oh"],
  shocked: ["round", "oh", "raised"],
  cool: ["squint", "smirk"],
  shy: ["closed", "small"],
  thinking: ["glance", "pout"],
  suspicious: ["squint", "flat", "tilted"],
  excited: ["joy", "grin"],
  annoyed: ["squint", "frown", "down"],
  proud: ["closed", "smirk", "raised"],
  nervous: ["open", "wobble", "worried"],
  sad: ["closed", "frown", "worried"],
  confused: ["open", "pout", "tilted"],
  laughing: ["joy", "grin", "raised"],
  focused: ["open", "flat", "down"],
  dizzy: ["cross", "wobble"],
  innocent: ["round", "small"],
  bored: ["squint", "pout"],
};

function Face({ glasses, mood }: { glasses: boolean; mood: Mood }) {
  const [eye, mouth, brow] = expressions[mood];
  return (
    <g className="expression">
      <g className="blink">
        <path
          className="pupil"
          d={eyes[eye]}
          strokeWidth={
            eye === "open" || eye === "glance" ? 7 : eye === "round" ? 3.5 : 4.5
          }
        />
      </g>
      {brow && (
        <path
          d={brows[brow]}
          strokeWidth="3.2"
          transform={glasses ? "translate(0 -4)" : undefined}
        />
      )}
      <path
        fill={mouth === "grin" ? ink : "none"}
        strokeWidth={mouth === "grin" ? 3 : 4.4}
        d={lips[mouth]}
      />
      {mood === "shy" && (
        <path
          stroke="#ff8061"
          strokeWidth="3.4"
          d="M72 115l-3 6m10-6-3 6m70-7-3 6m10-6-3 6"
        />
      )}
      {mood === "nervous" && (
        <path
          d="M159 78q-13 17-1 17q10-2 1-17Z"
          strokeWidth="3"
          fill="#93dafa"
        />
      )}
      {glasses && (
        <path
          strokeWidth="4"
          d="M72 102C71 81 105 80 105 102C105 124 72 123 72 102ZM118 101C118 80 150 78 151 100C152 123 118 122 118 101ZM105 102Q111 97 118 101M56 96L72 99M151 99L168 94"
        />
      )}
    </g>
  );
}

function Head({
  glasses,
  mood,
  crown,
}: {
  glasses: boolean;
  mood: Mood;
  crown: boolean;
}) {
  return (
    <g className="head">
      <g className="sketch-paper" fill={paper}>
        <Line
          first="M52 103C43 103 39 87 55 85C58 62 84 54 108 55C141 53 164 65 169 87C185 85 185 109 170 109C169 134 149 148 113 149C79 150 54 137 52 103Z"
          second="M53 104C41 103 41 86 55 86C59 63 82 55 108 54C143 54 165 67 168 86C184 87 185 107 169 109C170 132 147 149 112 148C75 150 56 135 53 104Z"
        />
      </g>
      <g className="fringe" strokeWidth="5.6">
        <Line
          first="M61 74C72 83 108 61 95 54C84 48 79 77 98 77C115 77 134 55 121 53C109 52 108 75 124 76Q142 78 151 66"
          second="M62 73C73 84 107 61 96 54C83 48 79 78 98 76C116 76 134 56 121 54C110 52 108 76 125 77Q143 77 151 67"
        />
      </g>
      <Face glasses={glasses} mood={mood} />
      {crown && (
        <g className="floating-crown">
          <g transform="translate(50 9) rotate(-12 30 19) scale(.49)">
            <CrownMark />
          </g>
          <path
            className="crown-ticks"
            strokeWidth="4.2"
            d="M41 29L30 24M47 20L42 10"
          />
        </g>
      )}
    </g>
  );
}

export function Puppet({
  color = "#3051eb",
  glasses = false,
  sleep = false,
  pose = "wave",
  drawingArm,
  mood,
  crown = true,
}: {
  color?: string;
  glasses?: boolean;
  sleep?: boolean;
  pose?: "wave" | "sit" | "cheer";
  mood?: Mood;
  drawingArm?: "left" | "right";
  crown?: boolean;
}) {
  const happy = pose === "cheer" && !sleep;
  const expression = sleep ? "sleepy" : (mood ?? (happy ? "excited" : "happy"));
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 260"
      aria-hidden="true"
      className={"puppet " + pose}
      color="#191921"
      data-mood={expression}
      stroke={ink}
      fill="none"
      strokeWidth="5.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="baseline">
        <path
          className="ground"
          d="M52 249Q94 246 168 248"
          strokeWidth="3"
          opacity=".38"
        />
      </g>
      <g className="figure">
        <g className="outfit">
          <g className="feet">
            <g className="left-step">
              <path d="M91 209L88 239" strokeWidth="6" />
              <path
                fill={ink}
                d="M88 235C67 227 52 244 64 245Q75 246 91 244Z"
              />
            </g>
            <g className="right-step">
              <path d="M128 207L134 238" strokeWidth="6" />
              <path fill={ink} d="M132 235Q152 227 161 242Q163 246 131 243Z" />
            </g>
          </g>
          {drawingArm !== "left" && (
            <Arm raised={pose !== "sit" && !sleep} color={color} />
          )}
          {drawingArm !== "right" && (
            <g transform={mirror}>
              <Arm raised={happy} color={color} />
            </g>
          )}
          <Hoodie color={color} />
        </g>
        <Head glasses={glasses} mood={expression} crown={crown} />
      </g>
    </svg>
  );
}
