import React, { memo, useState, useMemo } from 'react';
import IframePlayer from '../../media/VideoGallery/IframePlayer';
import useMultiselectTemplateStore from '../../hooks/useMultiselectTemplateStore';
import VideoTemplate from '../../common/projectDataList/VideoTemplate';
import PopcornPreview from '../../common/libraryElements/PopcornPreview';
import NicheScript from "./NicheScript";


const Preview = memo(() => {
  const [state, setState] = useState('Hey');
  const templateStore = useMultiselectTemplateStore();

  const { selectedVideo, selectedOverlay, selectedNiche } = templateStore;

  const videoElements = useMemo(() => {
    if (!selectedVideo.size) {
      return <span>Not Find</span>;
    }
    const result = [];
    selectedVideo.forEach(item => {
      result.push(<VideoTemplate
        className="video__item video-element"
        onPreview={() => {}}
        onSelect={() => {}}
        item={item}
      />);
    });
    return result;
  }, [selectedVideo]);

  const overlayElement = useMemo(() => {
    if (!selectedOverlay) {
      return <span>Not Find</span>;
    }
    // todo disabled if !selectedvideo size
    return (
      <PopcornPreview
        className="overlays__item"
        onClick={(overlay) => {}}
        item={selectedOverlay}
      />
    );
  }, [selectedVideo.size, selectedOverlay]);

  const scriptElement = useMemo(() => {
    if (!selectedNiche) {
      return <span>Not Find</span>;
    }
    // todo disabled if !selectedvideo size
    return (
      <NicheScript
        onClick={(item) => {
        }}
        item={selectedNiche}
      />
    );
  }, [selectedNiche]);


  return (
    <>
      <div className="search">
        <h4 className="search-title">Preview</h4>
        <span
          className="library__search-box search-box preview-box"
        >
          Complete your selection and add the files to the timeline
        </span>
      </div>
      <div className="generator-list preview-tab__content">
        <div className="preview-tab-settings">
          <div className="preview-tab__content-overlays video-list">
            <div className="elements-list list-items">
              {videoElements}
              {overlayElement}
            </div>
          </div>
          <div className="preview-tab__content-scripts">
            {scriptElement}
          </div>
        </div>
        <div className="preview-tab__content-watch">
          <div style={{ background: '#000000', width: '100%', height: 'auto' }}>HI</div>
        </div>
      </div>
    </>
  );
});

export default Preview;
