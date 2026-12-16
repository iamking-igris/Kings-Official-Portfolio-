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

function Face({
  glasses,
  sleep,
  happy,
}: {
  glasses: boolean;
  sleep: boolean;
  happy: boolean;
}) {
  return (
    <g className="expression">
      {sleep ? (
        <path
          d="M81 105Q89 115 97 104M127 104Q135 114 142 103M108 124C108 115 117 115 116 123C115 131 107 130 108 124Z"
          strokeWidth="4"
        />
      ) : (
        <>
          <g className="blink">
            <path className="pupil" d="M89 100Q88 104 89 109" strokeWidth="7" />
            {happy ? (
              <path d="M126 107Q134 97 142 105" strokeWidth="4.5" />
            ) : (
              <path className="pupil" d="M134 99L134 108" strokeWidth="7" />
            )}
          </g>
          {happy ? (
            <path
              fill={ink}
              strokeWidth="3"
              d="M101 123Q112 126 123 121C120 136 105 138 101 123Z"
            />
          ) : (
            <path strokeWidth="4.5" d="M102 123Q112 134 123 120" />
          )}
        </>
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
  sleep,
  happy,
  crown,
}: {
  glasses: boolean;
  sleep: boolean;
  happy: boolean;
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
      <Face glasses={glasses} happy={happy} sleep={sleep} />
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
  crown = true,
}: {
  color?: string;
  glasses?: boolean;
  sleep?: boolean;
  pose?: "wave" | "sit" | "cheer";
  drawingArm?: "left" | "right";
  crown?: boolean;
}) {
  const happy = pose === "cheer" && !sleep;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 260"
      aria-hidden="true"
      className={"puppet " + pose}
      color="#191921"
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
            <path d="M91 209L88 239M128 207L134 238" strokeWidth="6" />
            <path
              fill={ink}
              d="M88 235C67 227 52 244 64 245Q75 246 91 244ZM132 235Q152 227 161 242Q163 246 131 243Z"
            />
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
        <Head glasses={glasses} sleep={sleep} happy={happy} crown={crown} />
      </g>
    </svg>
  );
}
