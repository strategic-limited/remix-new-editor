import React, { useEffect, useState, useRef } from 'react';
import { observer } from 'mobx-react';
import videojs from 'video.js';
import adapter from 'webrtc-adapter';
import RecordRTC from 'recordrtc';

import WaveSurfer from 'wavesurfer.js';
import Wavesurfer from 'videojs-wavesurfer-dealiased/dist/videojs.wavesurfer';
import MicrophonePlugin from 'wavesurfer.js/dist/plugin/wavesurfer.microphone';
import 'videojs-record-dealiased/dist/videojs.record';
import 'videojs-record-dealiased/dist/plugins/videojs.record.ts-ebml';
import useMediaStore from '../hooks/useMediaStore';

WaveSurfer.microphone = MicrophonePlugin;

const videoJsOptions = {
  controls: true,
  width: 540,
  height: 304,
  fluid: false,
  controlBar: {
    volumePanel: true,
    fullscreenToggle: false,
  },
  plugins: {
    wavesurfer: {
      src: 'live',
      waveColor: '#36393b',
      progressColor: 'black',
      debug: true,
      cursorWidth: 1,
      msDisplayMax: 20,
      hideScrollbar: true,
    },
    record: {
      maxLength: 60,
      convertEngine: 'ts-ebml',
    },
  },
};

export default observer(({ options: { type } }) => {
  const {
    uploadMedia,
    storeAsset,
  } = useMediaStore();

  const [saveOptionsVisible, setSaveOptionsVisible] = useState(false);
  const [recording, setRecording] = useState(null);
  const [recordData, setRecordData] = useState(null);

  const handleDownload = () => {
    if (!recording) {
      return;
    }
    recording.saveAs({ video: `${type}.webm` });
  };

  const handleUpload = async (blob) => {
    if (!blob) {
      return;
    }
    const asset = await uploadMedia({ data: blob });
    console.log(asset);
    const item = await storeAsset(asset, 'video');
  };

  videoJsOptions.plugins.record[type] = true;

  useEffect(() => {
    const player = videojs('recorder-modal__player', videoJsOptions, () => {
      // print version information at startup
      const versionInfo = `Using video.js ${videojs.VERSION
      } with videojs-record ${videojs.getPluginVersion('record')
      } and recordrtc ${RecordRTC.version}`;
      videojs.log(versionInfo);
    });

    player.on('deviceReady', () => {
      console.log('device is ready!');
    });
    player.on('startRecord', () => {
      console.log('started recording!');
      setSaveOptionsVisible(false);
    });
    player.on('finishRecord', () => {
      // recordedData is a blob object containing the recorded data that
      // can be downloaded by the user, stored on server etc.
      console.log('finished recording: ', player.recordedData);
    });
    // converter started processing
    player.on('startConvert', () => {
      console.log('started converting!');
    });
    player.on('finishConvert', () => {
      // the convertedData object contains the recorded data that
      // can be downloaded by the user, stored on server etc.
      console.log('finished converting: ', player.convertedData);
      setSaveOptionsVisible(true);
      setRecording(player.record());
      setRecordData(player.convertedData);
    });
    player.on('error', (element, error) => {
      console.warn(error);
    });
    player.on('deviceError', () => {
      console.error('device error:', player.deviceErrorCode);
    });

    return () => (player ? player.dispose() : null);
  }, [type]);


  return (
    <React.Fragment>
      <div data-vjs-player>
        <video id="recorder-modal__player" className="video-js vjs-default-skin" playsInline />
      </div>
      <div className={`recorder-modal-options ${saveOptionsVisible ? '' : 'recorder-modal-options_hidden'}`}>
        <button className="recorder-modal-options__button recorder-modal-options__button_save" onClick={handleDownload}>Download</button>
        <button className="recorder-modal-options__button recorder-modal-options__button_upload" onClick={() => handleUpload(recordData)}>Upload to Lib</button>
      </div>
    </React.Fragment>
  );
});
