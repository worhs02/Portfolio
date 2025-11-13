import styled from "styled-components";
import dynamic from "next/dynamic";
import { media } from "styles/theme";

const TextAnimation = dynamic(() => import("./TextAnimation"));

const Page1 = () => {
  return (
    <Container className="flex fixed">
      <TextAnimation />
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  padding: 0 2rem;
  .text {
    color: ${({ theme }) => theme.color.white};
    position: relative;
    font-weight: 600;
    &__name {
      font-size: clamp(3rem, 8vw, 5rem);
      ${media.tablet} {
        font-size: clamp(2.5rem, 6vw, 4rem);
      }
      ${media.mobile} {
        font-size: clamp(2rem, 8vw, 3rem);
      }
    }
    &__fe {
      font-weight: 100;
      margin-top: clamp(2rem, 5vh, 5rem);
      font-size: clamp(2rem, 5vw, 3rem);
      color: ${({ theme }) => theme.color.blue};
      ${media.mobile} {
        font-size: clamp(1.5rem, 5vw, 2.5rem);
      }
    }
  }
`;

export default Page1;
