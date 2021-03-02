import React from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import Stepper from '@material-ui/core/Stepper';
import Step from '@material-ui/core/Step';
import StepButton from '@material-ui/core/StepButton';

// need to improve
function getSteps() {
  return ['Video', 'Script', 'Overlay'];
}

// function getStepContent(step) {
// todo
// }

const HorizontalStepper = (props) => {
  const {
    classNameContainer,
  } = props;

  const [activeStep, setActiveStep] = React.useState(0);
  const steps = getSteps();

  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  return (
    <div className={classnames('stepper-container', classNameContainer)}>
      <Stepper
        nonLinear
        activeStep={activeStep}
      >
        {steps.map((label, index) => (
          <Step key={label}>
            <StepButton onClick={handleStep(index)}>
              {label}
            </StepButton>
          </Step>
        ))}
      </Stepper>
    </div>
  );
};

HorizontalStepper.propTypes = {
  classNameContainer: PropTypes.string,
};

export default HorizontalStepper;
