import React, { memo, useState } from 'react';
import IframePlayer from '../../media/VideoGallery/IframePlayer';
import useMultiselectTemplateStore from '../../hooks/useMultiselectTemplateStore';


const Preview = memo(() => {
  const [state, setState] = useState('Hey');
  const templateStore = useMultiselectTemplateStore();

  return (
    <div className="preview">
      <div className="preview__header">
        <h4>Preview</h4>
        <span>Complete your selection and add the files to the timeline</span>
      </div>
      <div className="preview__content">
        <div className="preview__content-overlays">
          <div>List of Overlays</div>
        </div>
        <div className="preview__content-scripts">
          <span>Selected niche script</span>
        </div>
        <div className="preview__content-watch">
          <div style={{ background: '#000000', width: '100%', height: 'auto' }}>HI</div>
        </div>
      </div>
    </div>
  );
});

export default Preview;
