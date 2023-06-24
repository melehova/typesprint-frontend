import { useEffect, useState } from "react";
import { StyledRow, StyledText,StyledName, StyledProgressSlider, StyledProgressFill } from "./styled";
import PropTypes from 'prop-types';

const PlayerRow = ({ player: { name, color } }) => {

    const [progress, setProgress] = useState(0);

    useEffect(() => {

        if (progress < 100) {
            setTimeout(() => {
                setProgress(state => state + 5);
            }, 1000)
        }

    }, [progress])

    return (<StyledRow>
        <StyledName color={color}>{name}</StyledName>
        <StyledProgressSlider>
            <StyledProgressFill color={color} style={{ width: `${progress}%` }} />
        </StyledProgressSlider>
        <StyledText color={color}>speed</StyledText>
    </StyledRow>)
}

PlayerRow.propTypes = {
    player: PropTypes.object.isRequired,
};

export default PlayerRow