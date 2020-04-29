import * as React from 'react';
import { observer } from 'mobx-react';
import captureVideoFrame from 'capture-video-frame';
import { Player, ControlBar } from 'video-react';
import createTexture from 'gl-texture2d';
import createTransition from 'gl-transition';
import transitions from 'gl-transitions';

import PropTypes from '../../../lib/PropTypes';
import FieldBuilder from '../../form/FieldBuilder';
import { FROM, KIND, TO } from '../../../lib/constants/popcorn';
import useMediaStore from '../../hooks/useMediaStore';

// TODO: move to helpers
const loadImage = async src => new Promise((resolve, reject) => {
  const img = new Image();
  img.setAttribute('crossOrigin', 'anonymous');
  img.onload = () => resolve(img);
  img.onerror = reject;
  img.onabort = reject;
  img.src = src;
});

const VideoTransitionSettings = observer(({ element, update, fields, find }) => {
  const [isCaptured, setIsCaptured] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [images, setImages] = React.useState({ to: null, from: null });
  const fromPlayer = React.useRef(null);
  const toPlayer = React.useRef(null);
  const canvasEl = React.useRef(null);
  const { uploadMedia } = useMediaStore();

  async function makeTransition() {
    const { from: fromFrame, to: toFrame } = images;
    const { kind } = element.popcornOptions || 'cube';
    const { current: canvas } = canvasEl;

    const imageFrom = await loadImage(fromFrame.dataUri);
    const imageTo = await loadImage(toFrame.dataUri);

    try {
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, -1, 4, 4, -1]), // see a-big-triangle
        gl.STATIC_DRAW,
      );
      gl.viewport(0, 0, canvas.width, canvas.height);

      const from = createTexture(gl, imageFrom);
      from.minFilter = gl.LINEAR;
      from.magFilter = gl.LINEAR;

      const to = createTexture(gl, imageTo);
      to.minFilter = gl.LINEAR;
      to.magFilter = gl.LINEAR;

      const transition = createTransition(gl, transitions.find(t => t.name === kind));
      // https://github.com/gl-transitions/gl-transitions/blob/master/transitions/cube.glsl

      // animates forever!
      const loop = (t) => {
        if (isPlaying) {
          requestAnimationFrame(loop);
        }
        // requestAnimationFrame(loop);
        transition.draw(
          (t / 1000) % 1,
          from,
          to,
          canvas.width,
          canvas.height,
          { persp: 1.5, unzoom: 0.6 },
        );
      };
      // if (isPlaying) {
      requestAnimationFrame(loop);
      // }
    } catch (e) {
      console.log(e);
    }
  }

  React.useEffect(() => {
    (async () => {
      if (element.popcornOptions.kind && images.from && images.to) {
        await makeTransition();
      }
    })();
  }, [isPlaying]);

  console.log('VideoTransitionSettings element ', element);

  const { popcornOptions: values } = element || {};

  React.useEffect(() => {
    // TODO: handle images loading on first render if the images were already stored in element
  }, []);

  const fromVideo = React.useMemo(() => {
    const { popcornOptions } = element || {};

    if (popcornOptions) {
      return find(popcornOptions.from);
    }
    return null;
  }, [element]);

  const toVideo = React.useMemo(() => {
    const { popcornOptions } = element || {};

    if (popcornOptions) {
      return find(popcornOptions.to);
    }
    return null;
  }, [element]);

  React.useEffect(() => {
    const { start, end } = fromVideo.popcornOptions;
    if (fromPlayer && fromPlayer.current) {
      // fromPlayer.current.video.video.setAttribute('crossOrigin', 'anonymous');
      fromPlayer.current.video.seek(end - start - 1);
    }
  }, [fromVideo]);

  React.useEffect(() => {
    if (toPlayer && toPlayer.current) {
      // toPlayer.current.video.video.setAttribute('crossOrigin', 'anonymous');
      toPlayer.current.video.seek(1);
    }
  }, [toVideo]);

  const handleCaptureClick = async () => {
    setIsPlaying(false);
    if (isCaptured) {
      return setIsCaptured(false);
    }
    let fromFrame;
    let toFrame;

    if (fromVideo) {
      fromFrame = captureVideoFrame(fromVideo.id, 'png');
    }
    if (toVideo) {
      toFrame = captureVideoFrame(toVideo.id, 'png');
    }

    setImages({ from: fromFrame, to: toFrame });

    return setIsCaptured(true);
  };

  const handleSave = React.useCallback(async () => {
    const { from, to } = images;

    if (from && to) {
      const [fromImage, toImage] = await Promise.all([
        uploadMedia({ data: from.blob }),
        uploadMedia({ data: to.blob }),
      ]);

      update({
        fromUrl: fromImage.url,
        toUrl: toImage.url,
      });
    }
  }, [images]);

  return (
    <div className="video-transition-form">
      {values && (
        <React.Fragment>
          <FieldBuilder name={KIND} value={values.kind} onChange={update} {...fields[KIND]} />
          <FieldBuilder name={FROM} value={values.from} onChange={update} {...fields[FROM]} />
          <FieldBuilder name={TO} value={values.to} onChange={update} {...fields[TO]} />
        </React.Fragment>
      )}
      {isCaptured ? (
        <React.Fragment>
          {
          //   values && values.fromUrl && (
          //   <div
          //     className="video-transition-preview"
          //     style={{
          //       backgroundImage: `url(${values.fromUrl})`,
          //       backgroundRepeat: 'no-repeat',
          //       backgroundSize: 'contain',
          //       width: 300,
          //       height: 300 * 0.5625,
          //     }}
          //   />
          // )
          }
          {
          //   values && values.toUrl && (
          //   <div
          //     className="video-transition-preview"
          //     style={{
          //       backgroundImage: `url(${values.toUrl})`,
          //       backgroundRepeat: 'no-repeat',
          //       backgroundSize: 'contain',
          //       width: 300,
          //       height: 300 * 0.5625,
          //     }}
          //   />
          // )
          }
          <canvas ref={canvasEl} width={300} height={300 * 0.5625} />
          <button
            disabled={!images || !images.from || !images.to}
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? 'stop' : 'play'}
          </button>
          <button type="button" onClick={handleSave}>
            save
          </button>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Player
            ref={fromPlayer}
            src={fromVideo && fromVideo.popcornOptions ? fromVideo.popcornOptions.src : ''}
            videoId={fromVideo.id}
            crossOrigin="anonymous"
          >
            <ControlBar autoHide={false} />
          </Player>
          <Player
            ref={toPlayer}
            src={toVideo && toVideo.popcornOptions ? toVideo.popcornOptions.src : ''}
            videoId={toVideo.id}
            crossOrigin="anonymous"
          >
            <ControlBar autoHide={false} />
          </Player>
        </React.Fragment>
      )}
      <button type="button" onClick={handleCaptureClick}>{isCaptured ? 'Reselect' : 'Capture'}</button>
    </div>
  );
});

VideoTransitionSettings.propTypes = {
  element: PropTypes.shape({
    id: PropTypes.string,
    popcornOptions: PropTypes.shape({
      url: PropTypes.string,
    }),
  }),
  update: PropTypes.func.isRequired,
  find: PropTypes.func.isRequired,
  fields: PropTypes.shape({}),
};

export default VideoTransitionSettings;
