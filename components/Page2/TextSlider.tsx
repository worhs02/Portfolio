import styled from "styled-components";
import { media } from "styles/theme";

const TextSlider = () => (
  <SlideContainer>
    <div
      style={{
        width: "100%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "500%",
          overflow: "hidden",
          display: "flex",
          animation: "slide 20s infinite",
        }}
      >
        <Slide>
          <span className="__text">Backend</span>
        </Slide>
        <Slide>
          <span className="__text">SpringBoot</span>
        </Slide>
        <Slide>
          <span className="__text">JAVA</span>
        </Slide>
        <Slide>
          <span className="__text">Swift</span>
        </Slide>
        <Slide>
          <span className="__text">MySQL</span>
        </Slide>
      </div>
    </div>
  </SlideContainer>
);

const SlideContainer = styled.div`
  width: 100%;
  margin-top: 1rem;
  overflow: hidden;
`;

const Slide = styled.div`
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 800;
  padding-left: 4%;
  width: 100%;
  white-space: nowrap;
  ${media.tablet} {
    font-size: clamp(2rem, 4.5vw, 3.5rem);
  }
  ${media.mobile} {
    font-size: clamp(1.8rem, 6vw, 3rem);
  }
  .__text {
    background: ${({ theme }) => theme.color.blue};
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

export default TextSlider;
