import styled from 'styled-components';
import { colors } from '../../assets/colors';
import { typingFont } from '../../assets/fonts';
import { basicShadow } from '../../assets/shadows';

export const StyledTypingBlock = styled.div`
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 2rem 0;
isolation: isolate;

max-width: 1200px;
width: 100%;
background: #FFFFFF;
margin: 1rem;
overflow: hidden;

${basicShadow}
border-radius: 25px;

& .words, .typed-words {
    display: flex;
    width: 50%;
    justify-content: left;
    gap: 1ch;
    & .word {
        ${typingFont}
        color: ${colors.black};
        white-space: nowrap;
    }
}

& .typed-words {
    justify-content: right;

    & .typed-word {
        ${typingFont}
        color: ${colors.black}99;
        white-space: nowrap;
    }
    & #test-input {
        caret-color:black;
        padding-left: 0.25em;
        display: inline-block;
        text-align: right;
        width: fit-content;
        ${typingFont}
        white-space: nowrap;
        color: ${colors.primary};
        outline: none;
        border: none;
    }
}
`;