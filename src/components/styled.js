import styled from "styled-components";
import { subSloganFont } from "../assets/fonts";
import { colors } from "../assets/colors";
import { basicShadow } from "../assets/shadows";

export const Page = styled.div`
padding: auto 0;
display: flex;
flex-direction: column;
align-items: center;
`;

export const Board = styled.div`
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 2rem 0;
${basicShadow}
border-radius: 25px;
max-width: 1200px;
width: 100%;
background: #FFFFFF;
`;

export const H2 = styled.h2`
${subSloganFont}
color: ${colors.black};
`;