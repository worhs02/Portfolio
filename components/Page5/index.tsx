import { projects } from "public/data";
import styled from "styled-components";
import { media } from "styles/theme";
import ProjectBox from "./ProjectBox";

const Page5 = () => {
  return (
    <Container>
      <Title text="Projects.">Projects.</Title>
      <div className="contents">
        {projects.map((project, idx) => (
          <div className="contents__content" key={idx.toString()}>
            <ProjectBox {...{ project, idx }} />
          </div>
        ))}
      </div>
      <div className="text">{`Designed & Developed By `}</div>
    </Container>
  );
};

const Container = styled.div`
  position: relative;
  overflow-x: hidden;
  margin-top: clamp(5rem, 10vh, 10rem);
  box-sizing: border-box;
  width: 100%;
  .contents {
    margin-top: clamp(3rem, 5vh, 5rem);
    background-color: #E8DCC8;
    padding: clamp(4rem, 8vw, 8rem);
    padding-bottom: clamp(10rem, 20vh, 20rem);
    display: flex;
    flex-direction: column;
    ${media.tablet} {
      padding: clamp(3rem, 6vw, 6rem);
      padding-bottom: clamp(8rem, 15vh, 15rem);
    }
    ${media.mobile} {
      padding: clamp(2rem, 4vw, 4rem);
      padding-bottom: clamp(6rem, 12vh, 12rem);
    }
    &__content {
      padding-top: clamp(3rem, 5vh, 5rem);
      width: 100%;
      color: #3E3731;
      ${media.mobile} {
        padding-top: clamp(2rem, 3vh, 3rem);
      }
    }
  }
  .text {
    font-size: clamp(0.9rem, 1.2vw, 1.2rem);
    position: absolute;
    bottom: clamp(1rem, 2vw, 2rem);
    right: clamp(1rem, 2vw, 2rem);
    color: ${({ theme }) => theme.color.gray};
    font-weight: 800;
    ${media.mobile} {
      font-size: clamp(0.8rem, 1.5vw, 1rem);
    }
    ::after {
      color: #3E3731;
      content: "SongJaeGon";
    }
  }
`;

const Title = styled.div<{ text: string }>`
  color: ${({ theme }) => theme.color.neonGreen};
  position: absolute;
  box-sizing: border-box;
  font-size: clamp(4rem, 8vw, 8rem);
  font-weight: 800;
  left: clamp(2rem, 10vw, 10rem);
  width: 100%;
  ${media.tablet} {
    font-size: clamp(3rem, 6vw, 6rem);
    left: clamp(2rem, 6vw, 6rem);
  }
  ${media.mobile} {
    font-size: clamp(2.5rem, 8vw, 4rem);
    left: clamp(1rem, 5vw, 3rem);
    top: clamp(0.5rem, 1vh, 1rem);
  }

  ::after {
    content: "${({ text }) => `${text}`}";
    position: absolute;
    color: transparent;
    -webkit-text-stroke: clamp(0.05rem, 0.1vw, 0.1rem) ${({ theme }) => theme.color.neonBlue};
    top: clamp(-0.4rem, -0.4vw, -0.4rem);
    left: clamp(-0.4rem, -0.4vw, -0.4rem);
  }
`;

export default Page5;
