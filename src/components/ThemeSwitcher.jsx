
import styled from 'styled-components';
import PropTypes from 'prop-types';

const Button = styled.button`
  margin-right: 8px;
  padding: 8px;
`;

const ThemeSwitcher = ({ onThemeChange }) => {
  const handleThemeChange = (selectedTheme) => {
    onThemeChange(selectedTheme);
  };

  return (
    <div>
      <Button onClick={() => handleThemeChange('light')}>Light</Button>
      <Button onClick={() => handleThemeChange('dark')}>Dark</Button>
    </div>
  );
};

ThemeSwitcher.propTypes = {
    onThemeChange: PropTypes.func.isRequired,
  };

export default ThemeSwitcher;