import { skills } from "public/data";
import styled from "styled-components";
import { media } from "styles/theme";
import SkillBox from "./SkillBox";

const strongList = [
  "JAVA",
  "Python",
  "C",
  "Spring",
  "JPA",
  "Swift",
  "UIKit",
  "XML",
  "MySQL",
  "MariaDB",
  "Git",
  "Figma",
];

const Page3 = () => {
  return (
    <div className="flex">
      <Container className="flex">
        <Title text={"Strength."}>Strength.</Title>
        <div className="strong flex">
          {strongList.map((skill, idx) => (
            <div key={idx.toString()} className="strong__skill">
              {skill}
            </div>
          ))}
        </div>
        <div className="skills">
          {skills.map((skill, idx) => (
            <SkillBox key={idx.toString()} skill={skill} />
          ))}
        </div>
      </Container>
    </div>
  );
};

const Container = styled.div`
  width: 100%;
  max-width: min(1373px, 95vw);
  min-height: 100vh;
  padding: clamp(2rem, 5vw, 4rem);
  box-sizing: border-box;
  flex-direction: column;
  ${media.tablet} {
    padding: clamp(2rem, 4vw, 3rem);
  }
  ${media.mobile} {
    min-height: auto;
    margin: clamp(3rem, 5vh, 5rem) 0;
    padding: clamp(1.5rem, 3vw, 2rem);
  }
  .strong {
    width: 100%;
    margin-top: clamp(1.5rem, 2vw, 2rem);
    justify-content: space-between;
    flex-wrap: wrap;
    gap: clamp(0.5rem, 1vw, 1rem);
    ${media.tablet} {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    }
    ${media.mobile} {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
      gap: clamp(0.5rem, 1.5vw, 1rem);
    }
    &__skill {
      border: 0.2rem solid white;
      font-weight: 500;
      padding: clamp(0.3rem, 0.8vw, 0.5rem) clamp(0.5rem, 1.2vw, 1rem);
      border-radius: 1rem;
      color: ${({ theme }) => theme.color.white};
      font-size: clamp(0.9rem, 1.2vw, 1.1rem);
      text-align: center;
      white-space: nowrap;
      ${media.mobile} {
        font-size: clamp(0.8rem, 2vw, 1rem);
        padding: clamp(0.5rem, 1.5vw, 0.8rem);
      }
    }
  }
  .skills {
    width: 100%;
    margin-top: clamp(2rem, 3vw, 3rem);
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr));
    gap: clamp(1rem, 2vw, 2rem);
    ${media.mobile} {
      grid-template-columns: 1fr;
      gap: clamp(1.5rem, 2vw, 2rem);
    }
  }
`;

const Title = styled.div<{ text: string }>`
  width: 100%;
  color: ${({ theme }) => theme.color.blue};
  position: relative;
  font-size: clamp(2.5rem, 5vw, 3rem);
  font-weight: 800;
  padding: 0 clamp(0.5rem, 1vw, 1rem);
  ${media.tablet} {
    font-size: clamp(2rem, 4vw, 2.5rem);
  }
  ${media.mobile} {
    font-size: clamp(1.8rem, 5vw, 2.2rem);
    padding-left: clamp(1rem, 2vw, 1.5rem);
  }
  ::after {
    content: "${({ text }) => `${text}`}";
    position: absolute;
    color: ${({ theme }) => theme.color.white};
    top: -0.3rem;
    left: 0.7rem;
  }
`;

export default Page3;
