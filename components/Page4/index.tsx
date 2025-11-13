import styled from "styled-components";
import { careers, activities } from "public/data";
import CareerBox from "./CareerBox";
import { media } from "styles/theme";

const Page4 = () => {
  return (
    <Container className="flex">
      <div className="card">
        <Arraw
          style={{
            right: "0.5rem",
            top: "-0.2rem",
            transform: "rotate(40deg)",
          }}
        />
        <Title className="right" text="Career.">
          Career.
        </Title>
        <div className="card__content">
          {careers.map((career, idx) => (
            <CareerBox key={idx.toString()} career={career} />
          ))}
        </div>
      </div>
      <div className="card">
        <Arraw
          style={{
            left: "0.5rem",
            bottom: "-0.2rem",
            transform: "rotate(40deg)",
          }}
        />
        <Title className="left" text="Activity.">
          Activity.
        </Title>
        <div className="card__content">
          {activities.map((activity, idx) => (
            <CareerBox key={idx.toString()} career={activity} isEnd />
          ))}
        </div>
      </div>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  box-sizing: border-box;
  padding: clamp(3rem, 5vw, 5rem) clamp(2rem, 8vw, 10rem);
  flex-direction: column;
  position: relative;
  flex: 1;
  overflow: hidden;
  align-items: flex-start;
  ${media.tablet} {
    padding: clamp(2rem, 4vw, 4rem) clamp(2rem, 5vw, 6rem);
  }
  ${media.mobile} {
    padding: clamp(2rem, 3vw, 3rem) clamp(1rem, 3vw, 2rem);
    min-height: auto;
  }
  .card {
    box-sizing: border-box;
    width: 100%;
    display: flex;
    justify-content: space-around;
    position: absolute;
    &__content {
      flex: 0.8;
      max-width: 600px;
      ${media.tablet} {
        flex: 0.85;
      }
      ${media.mobile} {
        flex: 1;
        max-width: none;
      }
    }
    :first-child {
      padding-bottom: clamp(1.5rem, 2vw, 2rem);
      border: 0px solid ${({ theme }) => theme.color.red};
      border-right-width: clamp(0.3rem, 0.5vw, 0.5rem);
      top: clamp(1rem, 2vw, 2rem);
      right: clamp(2rem, 5vw, 5rem);
      ${media.tablet} {
        right: clamp(1.5rem, 3vw, 3rem);
      }
      ${media.mobile} {
        justify-content: flex-end;
        right: clamp(1rem, 2vw, 2rem);
        padding-right: clamp(1.5rem, 3vw, 2rem);
      }
    }
    :last-child {
      padding-top: clamp(1.5rem, 2vw, 2rem);
      border: 0px solid ${({ theme }) => theme.color.red};
      border-left-width: clamp(0.3rem, 0.5vw, 0.5rem);
      bottom: clamp(1rem, 2vw, 2rem);
      left: clamp(2rem, 5vw, 5rem);
      ${media.tablet} {
        left: clamp(1.5rem, 3vw, 3rem);
      }
      ${media.mobile} {
        justify-content: flex-start;
        left: clamp(1rem, 2vw, 2rem);
        padding-left: clamp(1.5rem, 3vw, 2rem);
      }
    }
  }
  .left {
    left: clamp(-0.5rem, -1vw, -1rem);
    top: clamp(-2rem, -3vw, -3rem);
  }
  .right {
    right: clamp(-0.5rem, -1vw, -1rem);
    bottom: clamp(-2rem, -3vw, -3rem);
  }
`;

const Title = styled.div<{ text: string }>`
  color: white;
  background-color: ${({ theme }) => theme.color.red};
  position: absolute;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  padding: clamp(0.3rem, 0.5vw, 0.5rem);
  ${media.tablet} {
    font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  }
  ${media.mobile} {
    font-size: clamp(1.5rem, 4vw, 2rem);
  }
  ::after {
    content: "${({ text }) => `${text}`}";
    position: absolute;
    color: ${({ theme }) => theme.color.black};
    top: 0.15rem;
    left: 0.15rem;
  }
`;

const Arraw = styled.div`
  position: absolute;
  height: clamp(2rem, 3vw, 3rem);
  width: clamp(0.3rem, 0.5vw, 0.5rem);
  background-color: ${({ theme }) => theme.color.red};
  ${media.mobile} {
    height: clamp(1.5rem, 2.5vw, 2rem);
  }
`;

export default Page4;
