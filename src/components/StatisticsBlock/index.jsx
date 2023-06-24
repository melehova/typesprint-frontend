import { useSelector } from 'react-redux';
import TimerSingle from '../Timer/Single';
import TimerMultiplayer from '../Timer/Multiplayer';
import { StyledWrapper, Property, PropertyBlock } from './styled';
import { symbols } from '../../assets/symbols'
import { userProfileSelector } from '../../store/user/selectors';
import { statisticsSelector } from '../../store/statistics/selectors';
import { useSingleGame } from '../../utils/hooks';

const StatisticsBlock = () => {
    const { speedWPM, accuracy, speedCPM } = useSelector(statisticsSelector);
    const authorized = useSelector(userProfileSelector);
    const isSingle = useSingleGame();

    return (
        <StyledWrapper>
            {authorized &&
                <PropertyBlock>
                    <Property>
                        {speedCPM}
                    </Property>
                    cpm
                </PropertyBlock>
            }
            <PropertyBlock>
                <Property>
                    {speedWPM}
                </Property>
                wpm
            </PropertyBlock>

            {isSingle ? <TimerSingle /> : <TimerMultiplayer />}

            <PropertyBlock>
                <Property>
                    {accuracy}
                </Property>
                %
            </PropertyBlock>

            {authorized &&
                <PropertyBlock>
                    <Property>
                        {symbols.firstPlaceMedal}
                    </Property>
                    TODO
                </PropertyBlock>
            }

        </StyledWrapper>
    )
}

export default StatisticsBlock