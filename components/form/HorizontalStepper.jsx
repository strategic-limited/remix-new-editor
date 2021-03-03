import React from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import Stepper from '@material-ui/core/Stepper';
import Step from '@material-ui/core/Step';
import StepButton from '@material-ui/core/StepButton';

const HorizontalStepper = (props) => {
  const {
    classNameContainer,
    steps,
  } = props;

  const [activeStep, setActiveStep] = React.useState(0);

  const handleStep = (step) => () => {
    setActiveStep(step);
    // todo: need implement update content after switched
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
  steps: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default HorizontalStepper;
