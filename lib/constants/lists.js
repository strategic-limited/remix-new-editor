import VideoElement from '../../components/media/elements/VideoElement';
import ImageElement from '../../components/media/elements/ImageElement';
// todo check it
import AudioPreview from '../../components/common/library/AudioPreview';

export const CONTENT = {
  VIDEO: VideoElement,
  AUDIO: AudioPreview,
  VOICE: AudioPreview,
  IMAGE: ImageElement,
};

export const SOURCES_WITHOUT_SEARCH = {
  DROPMOCK: true,
};
