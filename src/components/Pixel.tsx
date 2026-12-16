// Pixel's idle and purring poses share the same ink silhouette.
export function Pixel({ purr, crowned }: { purr: boolean; crowned: boolean }) {
  return (
    <svg
      viewBox="0 0 132 138"
      className={purr ? "pixel purring" : "pixel"}
      aria-hidden="true"
      fill="#1b1926"
      stroke="#14111e"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse
        cx="70"
        cy="129"
        rx="52"
        ry="5"
        fill="#130c30"
        opacity=".22"
        stroke="none"
      />
      <g className="cat-body">
        <path
          className="tail"
          d="M87 117 C129 121 128 80 112 82 Q104 83 109 92"
          strokeWidth="11"
          stroke="#1b1926"
          fill="none"
        />
        <path d="M37 82Q17 91 20 116C16 123 19 128 26 128H91Q103 126 94 118Q97 89 78 80Z" />
        <path
          d="M40 91Q60 99 81 91"
          stroke="#ff7555"
          strokeWidth="6"
          fill="none"
        />
        <path
          d="M40 93C43 108 37 124 45 125M74 98Q70 122 77 125"
          fill="none"
          stroke="#645b76"
          strokeWidth="3"
        />
        <circle cx="61" cy="96" r="5" strokeWidth="2" fill="#ffc62b" />
        <g className="cat-head">
          <path d="M17 59L15 30Q17 26 38 43Q57 38 75 43L96 26Q99 32 95 60C116 102 -4 106 17 59Z" />
          <path
            d="M22 49L21 38L31 46ZM83 46L91 36L90 48Z"
            stroke="none"
            fill="#ff9c8e"
          />
          {purr ? (
            <path
              d="M29 65q7 -11 15 0M68 65q8 -11 16 0"
              stroke="#ffeb9a"
              fill="none"
            />
          ) : (
            <g fill="#ffdd51" stroke="none">
              {[37, 75].map((x) => (
                <g key={x}>
                  <ellipse cx={x} cy="63" rx="9" ry="10" />
                  <ellipse cx={x} cy="63" rx="3" ry="8" fill="#110f20" />
                  <circle cx={x + 2} cy="59" r="2" fill="white" />
                </g>
              ))}
            </g>
          )}
          <path d="M51 69H61L56 74Z" fill="#ff9d8a" stroke="none" />
          <path
            d="M47 76Q53 82 56 75Q60 81 65 76"
            stroke="#fff9ed"
            strokeWidth="2.3"
            fill="none"
          />
          <path
            d="M23 73L3 70M22 78L5 82M89 73L109 69M90 78L109 81"
            strokeWidth="2.8"
          />
          {crowned && (
            <path
              d="M35 38L27 11L46 20L54 3L66 18L83 9L79 36Q53 33 35 38Z"
              fill="#ffc42f"
              transform="rotate(9 55 35)"
            />
          )}
          {purr && (
            <path
              d="M58 32C14 7 55 -3 58 13C70 -6 96 12 58 32Z"
              strokeWidth="3"
              fill="#ff705e"
            />
          )}
        </g>
      </g>
    </svg>
  );
}
