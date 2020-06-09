import React, { useEffect, useState } from 'react';
import { observer } from 'mobx-react';
import videojs from 'video.js';
import { ClipLoader } from 'react-spinners';
import WaveSurfer from 'wavesurfer.js';
import MicrophonePlugin from 'wavesurfer.js/dist/plugin/wavesurfer.microphone';

import 'recordrtc';
import 'videojs-wavesurfer-dealiased/dist/videojs.wavesurfer.min';
import 'videojs-record-dealiased/dist/videojs.record.min';
import 'videojs-record-dealiased/dist/plugins/videojs.record.ts-ebml.min';
import 'videojs-record-dealiased/dist/plugins/videojs.record.lamejs';

import useMediaStore from '../hooks/useMediaStore';
import useUiStore from '../hooks/useUIStore';

import { LIBRARY_TABS } from '../../lib/constants/library';
import { RECORDER_TYPES, RECORDER_VIDEOJS_CONFIG } from '../../lib/constants/recorder';
import { showError } from '../../lib/services/alertService';

WaveSurfer.microphone = MicrophonePlugin;

const EXTENSIONS_MAP = {
  [RECORDER_TYPES.AUDIO]: 'mp3',
  [RECORDER_TYPES.CAMERA]: 'webm',
  [RECORDER_TYPES.SCREEN]: 'webm',
};

export default observer(({ options: { type, useAudio }, handleClose }) => {
  const {
    uploadMedia,
    storeAsset,
  } = useMediaStore();

  const {
    setLibraryType,
  } = useUiStore();

  const [saveOptionsVisible, setSaveOptionsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const playerRef = React.useRef(null);
  const videoRef = React.useRef(null);

  let { current: player } = playerRef;

  const config = React.useMemo(
    () => RECORDER_VIDEOJS_CONFIG({ type, useAudio, WaveSurfer }),
    [type, useAudio]);

  useEffect(() => {
    console.log('useEffect');
    if (videoRef.current && useAudio !== undefined && type) {
      console.log('in if');
      player = videojs(videoRef.current, config);
      console.log('player', player);

      player.on('finishRecord', () => {
        setSaveOptionsVisible(true);
      });
      player.on('error', (element, error) => {
        console.log({ element, error });
        showError(error.message);
      });
      player.on('deviceError', () => {
        showError(`Recording device error, code ${player.deviceErrorCode}`);
      });
    }
  }, [videoRef, useAudio, type, config]);

  React.useEffect(() => () => () => {
    if (player) {
      player.dispose();
    }
  }, []);

  const handleDownload = React.useCallback(() => {
    if (!player) {
      return;
    }
    player.record().saveAs({ [type === RECORDER_TYPES.AUDIO ? RECORDER_TYPES.AUDIO : RECORDER_TYPES.CAMERA]: `${type}.${EXTENSIONS_MAP[type]}` });
  }, [player]);

  const handleUpload = React.useCallback(async () => {
    if (!player.recordedData) {
      return;
    }
    setIsLoading(true);
    try {
      console.log('In try');
      console.log('data', player.recordedData);
      const asset = await uploadMedia({ data: player.recordedData });
      console.log('asset', asset);
      await storeAsset(asset, LIBRARY_TABS.VIDEO);
      setLibraryType(LIBRARY_TABS.VIDEO);
      handleClose();
    } catch (e) {
      console.log('In catch');
      console.log('e.message', e.message);
      showError(e.message);
    } finally {
      setIsLoading(false);
    }
  }, [player]);

  return (
    <React.Fragment>
      {
        isLoading
          ? (
            <ClipLoader
              size={300}
              loading
            />
          ) : (
            <div>
              <div data-vjs-player>
                <video ref={videoRef} className="video-js vjs-default-skin" playsInline />
              </div>
              <div className={`recorder-modal-options ${saveOptionsVisible ? '' : 'recorder-modal-options_hidden'}`}>
                <button
                  className="recorder-modal-options__button recorder-modal-options__button_save"
                  onClick={handleDownload}
                >
                  Download
                </button>
                <button
                  className="recorder-modal-options__button recorder-modal-options__button_upload"
                  onClick={handleUpload}
                >
                  Upload to Lib
                </button>
              </div>
            </div>
          )
      }
    </React.Fragment>
  );
});
