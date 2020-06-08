import React, { useState } from 'react';
import { observer } from 'mobx-react';

import useProjectStore from '../../hooks/useProjectStore';

import FormTextField from '../../form/FormTextField';
import { toSeconds, toTimecode } from '../../../lib/utils/time';
import { SANTISECOND } from '../../../lib/constants/project';

const PlayTime = observer(() => {
  const [newDuration, onDurationChange] = useState(null);
  const projectStore = useProjectStore();
  const { time, duration: currentDuration, changeDuration } = projectStore;

  const editDuration = (value) => {
    onDurationChange(value);
  };

  return (
    <div className="play-time">
      <div className="time-current">
        {toTimecode(time / SANTISECOND, 2)}
      </div>
      <FormTextField
        className="time-total"
        onChange={(v) => editDuration(v)}
        onEnter={(v) => { changeDuration(toSeconds(v) * SANTISECOND); }}
        value={newDuration || toTimecode(currentDuration / SANTISECOND, 2)}
        onBlur={() => (newDuration ? changeDuration(toSeconds(newDuration) * SANTISECOND)
          : changeDuration(toSeconds(currentDuration)))}
      />
    </div>
  );
});

export default PlayTime;
