import axios from 'axios';
// without credentials
import styled from 'styled-components';
import { useState, useEffect, useRef } from 'react';
import { basicShadow } from '../assets/shadows';
import { typingFont } from '../assets/fonts';
import { colors } from '../assets/colors';
import { useToggle } from '../utils/hooks';
import { useSelector, useDispatch } from 'react-redux';

import {
    setTimerStarted,
} from '../store/uiReducer';


const StyledTypingBlock = styled.div`
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 2rem 0;
isolation: isolate;

max-width: 1200px;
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

const TypingBlock = () => {
    const [words, setWords] = useState([]);
    const [typedWords, setTypedWords] = useState([]);
    const [typedPart, setTypedPart] = useState('');
    const [currentWord, setCurrentWord] = useState('');
    const [isCompleted, toggleCompleted] = useToggle(false);
    const [isCorrect, setCorrect] = useState(true);

    const inputRef = useRef(null);
    const dispatch = useDispatch();
    const timerStarted = useSelector((state) => state.ui.timerStarted);

    useEffect(() => {
        const fetchWords = async () => {
            try {
                const { data } = await axios.get('https://random-word-api.vercel.app/api', {
                    params: {
                        words: 10
                    }
                });
                const set = [...new Set(data)];
                setWords(set);
                setCurrentWord(set[0]);
                setTypedWords([]);
                if (inputRef.current) {
                    inputRef.current.innerText = '';
                }
            } catch (error) {
                throw new Error('Fetch words failed');
            }
        };

        fetchWords();

    }, []);

    const handleTypingWord = (e) => {
        const { target, nativeEvent } = e;

        const letter = target.innerText.slice(-1);
        // if there are no more words
        if (!words.length) return

        const [currentPart, ...rest] = words;

        if (letter === currentPart[0]) {
            // correct typing
            if (typedPart + currentPart === currentWord) {
                // word is correct
                setCorrect(true);
                setWords([currentPart.slice(1), ...rest]);
                if (currentPart.length === 1) {
                    // if the end of the word
                    toggleCompleted();
                }
            }
        } else if (letter.trim() === '' && isCompleted) {
            // the word is completed (last one is space char)
            toggleCompleted();
            target.innerText = '';
            setTypedWords(prev => [...prev, currentWord]);
            setCurrentWord(rest[0]);
            setWords(rest);
        } else if (!nativeEvent.data) {
            // if deleted 
            const deleted = typedPart.slice(target.innerText.length);

            if (target.innerText + deleted + currentPart === currentWord) {
                // if deleted correct char
                setWords([(deleted + currentPart), ...rest]);

            } else if (target.innerText + currentPart === currentWord) {
                // if deleted and became correct
                setCorrect(true);
            }
        } else {
            // if incorrect typing
            setCorrect(false);
        }

        // move caret to the end of input
        const range = document.createRange();
        const selection = window.getSelection();
        range.selectNodeContents(target);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);

        setTypedPart(target.innerText);

        if (!timerStarted) {
            dispatch(setTimerStarted(Date.now()));
          }
    }

    return (
        <StyledTypingBlock>

            <div className='typed-words'>
                {typedWords &&
                    typedWords.map(w => (
                        <span key={w} className='typed-word'>{w}</span>
                    ))}
                <div id="test-input"
                    tabIndex="1"
                    contentEditable="true"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck="false"
                    onInput={handleTypingWord}
                    ref={inputRef}
                    suppressContentEditableWarning={true}
                    style={{ textDecoration: isCorrect ? 'none' : 'line-through' }}
                >
                </div>
            </div>

            <div className='words'>
                {words &&
                    words.map(w => (
                        <span key={w} className='word'>{w}</span>
                    ))}
            </div>
        </StyledTypingBlock>
    )
}

export default TypingBlock;