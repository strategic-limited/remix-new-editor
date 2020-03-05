import * as React from 'react';
import FormTextField from "../../form/FormTextField";
import {Container} from "reactstrap";

// todo implement it
export default () => (
  <div>
    <Container>
      <FormTextField
        label="Title"
        value={'title'}
        labelClass={'label-left'}
        inputClass={'long label-input'}
      />
    </Container>
  </div>
);
