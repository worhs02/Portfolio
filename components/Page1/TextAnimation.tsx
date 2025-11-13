import { useRef, useEffect, useState } from "react";
import styled from "styled-components";
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { media } from "../../styles/theme";

gsap.registerPlugin(ScrollTrigger);

// register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const TextAnimation = () => {
  const startTrigger = useRef(null);

  const text1 = useRef(null);
  const text2 = useRef(null);
  const borderText1 = useRef(null);
  const borderText2 = useRef(null);

  useEffect(() => {
    const config = {
      scrollTrigger: {
        trigger: startTrigger.current,
        start: "top top",
        toggleActions: "play play play play",
        scrub: 1,
      },
      x: 1500,
      duration: 1,
    };

    gsap.to(text1.current, config);
    gsap.to(borderText1.current, config);
    gsap.to(text2.current, {
      ...config,
      x: -1500,
    });
    gsap.to(borderText2.current, {
      ...config,
      x: -1500,
    });
  }, []);

  const [isShown, setIsShown] = useState(true);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (innerHeight < pageYOffset) setIsShown(false);
      else setIsShown(true);
    });
  }, []);

  return (
    <>
      <Container ref={startTrigger} isShown={isShown}>
        <div className="text">
          <div className="text__content" ref={text1}>
            SONG JAE GON
          </div>
          <div className="text__content second" ref={text2}>
            BACKEND
          </div>
        </div>
        <div
          style={{
            width: "100%",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Circle />
        </div>
        <div className="text">
          <div className="text__content__border" ref={borderText1}>
            SONG JAE GON
          </div>
          <div className="text__content__border second" ref={borderText2}>
            BACKEND
          </div>
        </div>
      </Container>
    </>
  );
};

const Container = styled.div<{ isShown: boolean }>`
  width: 100%;
  height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  opacity: ${({ isShown }) => (isShown ? 1 : 0)};
  transition: opacity 0.3s ease;
  .text {
    top: 25vh;
    width: 100%;
    position: absolute;
    font-family: Montserrat;
    font-weight: 900;
    font-size: clamp(4rem, 10vw, 10rem);
    line-height: clamp(6rem, 14vw, 14.6rem);
    white-space: nowrap;
    &__content {
      color: ${({ theme }) => theme.color.blue};
      &__border {
        color: transparent;
        -webkit-text-stroke: 0.02em ${({ theme }) => theme.color.blue};
      }
    }
    ${media.tablet} {
      font-size: clamp(3rem, 8vw, 7rem);
      line-height: clamp(5rem, 11vw, 10rem);
    }
    ${media.mobile} {
      font-size: clamp(2.5rem, 7vw, 5rem);
      line-height: clamp(4rem, 9vw, 8rem);
      white-space: pre-line;
    }
  }
  .second {
    position: absolute;
    left: auto;
    right: 0;
    ${media.tablet} {
      font-size: clamp(2.5rem, 7vw, 6rem);
    }
    ${media.mobile} {
      font-size: clamp(2rem, 6vw, 4rem);
    }
  }
`;

const Circle = styled.div`
  position: relative;
  width: clamp(15rem, 35vw, 35rem);
  height: clamp(15rem, 35vw, 35rem);
  border-radius: 50%;
  background-color: ${({ theme }) => theme.color.white};
  ${media.tablet} {
    width: clamp(12rem, 30vw, 25rem);
    height: clamp(12rem, 30vw, 25rem);
  }
  ${media.mobile} {
    width: clamp(10rem, 40vw, 20rem);
    height: clamp(10rem, 40vw, 20rem);
  }
`;

export default TextAnimation;
