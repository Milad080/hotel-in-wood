import styled, { css } from "styled-components";

// const test = css`
//   text-align: center;
// `;

// const Heading = styled.h1`
//   font-size: 40px;
//   font-weight: 60;
//   background-color: var(--color-brand-600);
//   padding: 2px 3px;
//   ${test}
//   &:hover {
//     background-color: var(--color-brand-900);
//   }
// `;

const Heading = styled.h1`
  ${(props) =>
    props.type === "h1" &&
    css`
      font-size: 3rem;
    `}
  ${(props) =>
    props.type === "h2" &&
    css`
      font-size: 2rem;
      font-weight: 700;
    `}
      ${(props) =>
    props.type === "h3" &&
    css`
      font-size: 1.5rem;
      font-weight: 600;
    `}
  padding: 2px 3px;
`;
export default Heading;
