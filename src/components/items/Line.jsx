import styled from "styled-components";

const Wrapper = styled.div`
  position: fixed;
  top: 0;
  right: 40px;
  height: 100vh;
  width: 30px;
  pointer-events: none;
  z-index: 0;
`;

export default function VerticalLine() {
  return (
    <Wrapper>
      <svg
        width="30"
        height="100%"
        viewBox="0 0 30 100"
        preserveAspectRatio="none"
      >
        <path
          fill="none"
          stroke="#dcb4ed"
          strokeWidth="5"
          strokeLinecap="round"
        >
          <animate
            attributeName="d"
            dur="6s"
            repeatCount="indefinite"
            values="
              M15 0 
              C 5 20, 25 40, 15 60
              C 5 80, 25 100, 15 120;

              M15 0 
              C 25 20, 5 40, 15 60
              C 25 80, 5 100, 15 120;

              M15 0 
              C 5 20, 25 40, 15 60
              C 5 80, 25 100, 15 120
            "
          />
        </path>
      </svg>
    </Wrapper>
  );
}
