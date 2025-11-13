import styled from "styled-components";
import Memoji from "public/memoji.svg";
import MemojiMobile from "public/memoji-mobile.svg";
import Cursor from "public/cursor.svg";
import { useState } from "react";
import { media } from "styles/theme";

const Information = () => {
  const [isHover, setIsHover] = useState(false);
  return (
    <Conatiner className="flex" {...{ isHover }}>
      <div
        className="memoji"
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
      >
        <div className="memoji__box">Developer</div>
        <Memoji className="memoji__svg pc-only" />
        <MemojiMobile className="memoji__svg mobile-only" />
        {!isHover && <Cursor className="memoji__cursor" />}
        <div className="memoji__circle" />
        <div className="memoji__info-circle" />
        <div className="memoji__info flex">
          {`
            송재곤
            2004.02.02
            가천대학교
            `}
        </div>
      </div>
      <div className="info">
        <div
          className="info__button"
          onClick={() => window.open("mailto:setiguy@gachon.ac.kr")}
        >
          setiguy@gachon.ac.kr
        </div>
        <div
          className="info__button"
          onClick={() => window.open("tel:010-9382-4855")}
        >
          010-9382-4855
        </div>
        <div
          className="info__button"
          onClick={() => window.open("https://github.com/worhs02")}
        >
          GITHUB
        </div>
        <div
          className="info__button"
          onClick={() =>
            window.open(
              "https://azin0202.notion.site/Introduce-0bf43d7c06204facbd3c54974ed86248"
            )
          }
        >
          RESUME
        </div>
      </div>
    </Conatiner>
  );
};

const Conatiner = styled.div<{ isHover: boolean }>`
  padding: clamp(2rem, 3vh, 3rem) clamp(2rem, 4vw, 5rem);
  position: relative;
  background-color: ${({ theme }) => theme.color.white};
  ${media.tablet} {
    padding: clamp(1.5rem, 2vh, 2rem) clamp(1.5rem, 3vw, 3rem);
  }
  ${media.mobile} {
    flex-direction: column;
    padding: 2rem 1rem;
  }
  .memoji {
    cursor: pointer;
    position: relative;
    &__box {
      position: absolute;
      background-color: ${({ theme }) => theme.color.gray};
      padding: clamp(0.4rem, 0.8vh, 0.5rem) clamp(1rem, 2vw, 1.5rem);
      font-weight: 800;
      font-size: clamp(1rem, 1.8vh, 1.5rem);
      border-radius: 2rem;
      color: ${({ theme }) => theme.color.white};
      left: -1rem;
      top: clamp(1rem, 2vh, 1.8rem);
      transform: rotate(-10deg);
      border: 0.2rem solid white;
      ${media.mobile} {
        font-size: 1.2rem;
        padding: 0.5rem 1.2rem;
      }
    }
    &__svg {
      position: absolute;
      left: 3rem;
      top: 3rem;
      width: clamp(6rem, 12vh, 8rem);
      height: clamp(6rem, 12vh, 8rem);
      ${media.mobile} {
        width: 7rem;
        height: 7rem;
      }
    }
    &__cursor {
      position: absolute;
      left: 1.2rem;
      bottom: 1.2rem;
      fill: #fff;
      transform: rotate(60deg);
      animation: fade 1s linear infinite;
    }
    &__circle {
      width: clamp(10rem, 18vh, 13rem);
      height: clamp(10rem, 18vh, 13rem);
      border-radius: 50%;
      background-color: ${({ theme }) => theme.color.blue};
      ${media.mobile} {
        width: 11rem;
        height: 11rem;
      }
    }
    &__info-circle {
      opacity: ${({ isHover }) => (isHover ? 0.8 : 0)};
      transition: 0.3s;
      position: absolute;
      top: 0;
      width: clamp(10rem, 18vh, 13rem);
      height: clamp(10rem, 18vh, 13rem);
      border-radius: 50%;
      background-color: ${({ theme }) => theme.color.gray};
      ${media.mobile} {
        width: 11rem;
        height: 11rem;
      }
    }
    &__info {
      font-weight: 500;
      font-size: clamp(0.85rem, 1.5vh, 1rem);
      opacity: ${({ isHover }) => (isHover ? 1 : 0)};
      transition: 0.2s;
      position: absolute;
      top: -1rem;
      color: #fff;
      white-space: pre-line;
      text-align: center;
      line-height: clamp(1.5rem, 2.5vh, 2rem);
      width: clamp(10rem, 18vh, 13rem);
      height: clamp(10rem, 18vh, 13rem);
      ${media.mobile} {
        width: 11rem;
        height: 11rem;
        font-size: 0.95rem;
        line-height: 1.8rem;
      }
    }
  }
  .info {
    border-radius: 2.5rem;
    padding: clamp(2rem, 4vh, 4rem) clamp(1.5rem, 3vw, 3rem);
    margin-left: clamp(2rem, 5vw, 5rem);
    box-sizing: border-box;
    height: clamp(10rem, 18vh, 13rem);
    display: flex;
    font-weight: 600;
    font-size: clamp(0.85rem, 1.3vh, 1rem);
    letter-spacing: 0.1rem;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 0.2rem solid ${({ theme }) => theme.color.blue};
    ${media.tablet} {
      margin-left: clamp(1.5rem, 3vw, 3rem);
      height: clamp(10rem, 16vh, 12rem);
    }
    ${media.mobile} {
      margin-top: 3rem;
      margin-left: 0;
      height: auto;
      font-size: 1rem;
    }

    &__button {
      cursor: pointer;
      width: 100%;
      padding: clamp(0.6rem, 1.2vh, 0.8rem) clamp(1.5rem, 3vw, 2rem);
      border-radius: 2rem;
      border: 0.5rem solid ${({ theme }) => theme.color.white};
      background-color: ${({ theme }) => theme.color.gray};
      color: ${({ theme }) => theme.color.white};
      :not(:first-child) {
        margin-top: clamp(0.4rem, 0.8vh, 0.6rem);
      }
      :hover {
        background-color: ${({ theme }) => theme.color.blue};
      }
      ${media.mobile} {
        padding: 0.8rem 1.5rem;
        :not(:first-child) {
          margin-top: 0.6rem;
        }
      }
    }
  }
`;

export default Information;
