import { useSelector } from 'react-redux';
import Timer from './Timer';
import { StyledWrapper, Property, PropertyBlock } from './styled/StatisticsBlock';
import { symbols } from '../assets/symbols'

const StatisticsBlock = () => {
    const { speedWPM } = useSelector(state => state.statistics);
    const authorized = useSelector(state => state.user.userProfile);

    return (
        <StyledWrapper>
            {authorized &&
                <PropertyBlock>
                    <Property>
                        TODO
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

            <Timer />

            <PropertyBlock>
                <Property>
                    TODO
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