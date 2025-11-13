import { DefaultTheme } from "styled-components";

export const theme: DefaultTheme = {
  color: {
    black: "#3E3731",
    gray: "#8B7E74",
    blue: "#A0826D",
    white: "#FAF8F3",
    gradient: "linear-gradient(128.93deg, #D4C4B0 22.41%, #A0826D 93.45%)",

    green: "#9B8B7E",
    red: "#C9A88A",
    baige: "#F5EFE6",

    neonBlue: "#B5A48B",
    neonGreen: "#D4C4B0",
  },
};

const customMediaQuery = (maxWidth: number): string =>
  `@media (max-width: ${maxWidth}px)`;

export const media = {
  custom: customMediaQuery,
  desktop: customMediaQuery(1920),
  laptop: customMediaQuery(1440),
  tablet: customMediaQuery(1024),
  mobile: customMediaQuery(768),
  smallMobile: customMediaQuery(480),
};
