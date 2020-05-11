import SocialPublisherModal from '../../components/modals/SocialPublisherModal';
import EmailCampaingModal from '../../components/modals/EmailCampaignModal';
import SaveProjectModal from '../../components/modals/SaveProjectModal';
import RetargetOptInModal from '../../components/modals/RetargetOptInModal';
import PersonalizationModal from '../../components/modals/PersonalizationModal';
import TemplateGeneratorModal from '../../components/modals/TemplateGeneratorModal';
import VideoPlayerModal from '../../components/modals/VideoPlayerModal';

export const SOCIAL_CAMPAIGN_MODAL = 'social-campaign';
export const EMAIL_CAMPAIGN_MODAL = 'email-campaign';
export const RETARGET_OPT_IN_MODAL = 'retarget-opt-in';
export const SAVE_PROJECT_MODAL = 'save-project';
export const PERSONALIZATION_MODAL = 'personalization';
export const TEMPLATE_GENERATOR_MODAL = 'template-generator';
export const VIDEO_PLAYER_MODAL = 'video-player';

export const MODAL_CONFIG = [
  {
    id: SOCIAL_CAMPAIGN_MODAL,
    className: `${SOCIAL_CAMPAIGN_MODAL}-modal`,
    renderer: SocialPublisherModal,
    header: {
      tabs: [{
        label: 'SHARE',
      }],
      activeTab: 0,
      className: 'publisher-header',
    },
  },
  {
    id: EMAIL_CAMPAIGN_MODAL,
    className: `${EMAIL_CAMPAIGN_MODAL}-modal`,
    renderer: EmailCampaingModal,
    header: {
      tabs: [{
        label: 'SHARE',
      }],
      activeTab: 0,
      className: 'publisher-header',
    },
  },
  {
    id: SAVE_PROJECT_MODAL,
    className: `${SAVE_PROJECT_MODAL}-modal`,
    renderer: SaveProjectModal,
    header: {
      title: 'Save as...',
    },
  },
  {
    id: RETARGET_OPT_IN_MODAL,
    className: `${RETARGET_OPT_IN_MODAL}-modal`,
    renderer: RetargetOptInModal,
  },
  {
    id: PERSONALIZATION_MODAL,
    className: `${PERSONALIZATION_MODAL}-modal`,
    renderer: PersonalizationModal,
    header: {
      tabs: [{
        label: 'Personalization',
      }],
      activeTab: 0,
      className: 'personalization-header',
    },
  },
  {
    id: TEMPLATE_GENERATOR_MODAL,
    className: `${TEMPLATE_GENERATOR_MODAL}-modal`,
    renderer: TemplateGeneratorModal,
  },
  {
    id: VIDEO_PLAYER_MODAL,
    className: `${VIDEO_PLAYER_MODAL}-modal`,
    renderer: VideoPlayerModal,
    header: {
      title: '',
    },
  },
];
