import styled from "styled-components";
import { media } from "styles/theme";
import TextSlider from "./TextSlider";
import ProgressBar from "./ProgressBar";
import Information from "./Information";

const Page2 = () => (
  <Wrapper className="flex">
    <Container className="flex">
      <TextSlider />
      <ProgressBar />
      <Information />
      <TextBox className="flex pc-only">
        <div>
          <Bold>Backend</Bold>를 깊이 있게 다져나가고자 하는
          <Bold>주니어 개발자</Bold>입니다.{"\n"}
          Infra에도 관심을 가지는 등, 분야를 가리지 않고 적극적으로 개발에
          대한 관심사를 넓혀나가고 있습니다.{"\n"}
          <Bold>
            " 우물 안 개구리가 되지 말자, 내가 아는 것이 전부가 아니다. "
          </Bold>
          {"\n"}
          항상 되새기고 또 되새기는 문장입니다.{"\n"}그렇게 다양한 대외활동과
          협업경험을 쌓았으며, 매번
          <Bold>새로운 계획과 도전</Bold>은 큰 자극제가 되어 주었습니다.
        </div>
      </TextBox>

      <TextBox className="flex mobile-only">
        <div>
          <Bold>Backend</Bold>를 깊이 있게 다져나가고자 하는
          <Bold>주니어 개발자</Bold>입니다.{"\n"}
          Infra에도 관심을 가지는 등, 분야를 가리지 않고 적극적으로 개발에
          대한 관심사를 넓혀나가고 있습니다.{"\n"}
          <Bold>
            " 우물 안 개구리가 되지 말자, 내가 아는 것이 전부가 아니다. "
          </Bold>
          {"\n"}
          항상 되새기고 또 되새기는 문장입니다.{"\n"}그렇게 다양한 대외활동과
          협업경험을 쌓았으며, 매번
          <Bold>새로운 계획과 도전</Bold>은 큰 자극제가 되어 주었습니다.
        </div>
      </TextBox>
    </Container>
  </Wrapper>
);

const Wrapper = styled.div`
  margin-top: 100vh;
  min-height: 100vh;
  max-height: 100vh;
  padding: clamp(1rem, 2vh, 2rem) clamp(1rem, 3vw, 3rem);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  ${media.tablet} {
    padding: clamp(1rem, 2vh, 1.5rem) clamp(1rem, 2vw, 2rem);
  }
  ${media.mobile} {
    min-height: auto;
    max-height: none;
    padding: 2rem 1rem;
  }
`;

const Container = styled.div`
  border-radius: 2rem;
  width: 100%;
  max-width: min(1373px, 92vw);
  height: fit-content;
  max-height: 95vh;
  padding: clamp(2.5rem, 2.5vh, 2.5rem) clamp(1.5rem, 3vw, 3rem);
  box-sizing: border-box;
  background-color: ${({ theme }) => theme.color.white};
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  flex-direction: column;
  ${media.tablet} {
    max-width: 95vw;
    max-height: 88vh;
    padding: clamp(1.5rem, 2vh, 2rem);
  }
  ${media.mobile} {
    max-width: 95vw;
    max-height: none;
    padding: clamp(1.5rem, 2vh, 2rem) clamp(1rem, 2vw, 1.5rem);
  }
`;

const TextBox = styled.div`
  white-space: pre-line;
  line-height: 230%;
  margin-top: clamp(2rem, 3vw, 3rem);
  font-size: clamp(0.9rem, 1.2vw, 1.1rem);
  padding: 0 clamp(1rem, 3vw, 2rem);
  ${media.tablet} {
    font-size: clamp(1rem, 1.5vw, 1.2rem);
  }
  ${media.mobile} {
    font-size: clamp(1.1rem, 2vw, 1.3rem);
    line-height: 200%;
    font-weight: 700;
    padding: 0 clamp(1rem, 2vw, 2rem);
  }
`;

const Bold = styled.span`
  font-weight: 700;
  font-size: clamp(1.1rem, 1.4vw, 1.3rem);
  margin-left: 0.3rem;
  background: ${({ theme }) => theme.color.gradient};
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  ${media.tablet} {
    font-size: clamp(1.2rem, 1.6vw, 1.4rem);
  }
  ${media.mobile} {
    font-size: clamp(1.3rem, 2.2vw, 1.5rem);
    font-weight: 800;
  }
`;

export default Page2;
