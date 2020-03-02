import React, { Component, Fragment } from 'react';
import { Progress } from 'reactstrap';
import ReactTooltip from 'react-tooltip';
import { observer } from 'mobx-react';
import { observable, action } from 'mobx';

import PropTypes from '../../../../lib/PropTypes';
import FormTextField from '../../../form/FormTextField';
import FormCheckboxField from '../../../form/FormCheckboxField';
import SelectFormGroup from '../../../form/FormInputGroup/SelectFormGroup';
import { EMAIL_CAMPAIGN, SOCIAL_CAMPAIGN } from '../../../../globals/stores/modal.store';
import consts from '../../../../lib/consts/email.campaign.consts';

const { STAGES, EMBED_LOCATIONS, EMAIL_PROVIDERS, OPTIONS: { EMBED_LOCATION, EMAIL_PROVIDER }} = consts;

@observer
export default class EmailCampaign extends Component {
  static propTypes = {
    className: PropTypes.string,
    onCampaignFinished: PropTypes.func,
  };

  @observable
  currentStage = STAGES[0];
  @observable
  embedLocation = EMBED_LOCATIONS[0];
  @observable
  embedPage = '';
  @observable
  emailProvider = EMAIL_PROVIDERS[0];

  @action
  nextStage = () => {
    const { currentStage, embedLocation } = this;
    let nextStageIdx = Math.min(
      STAGES.findIndex(item => currentStage.key === item.key) + 1,
      STAGES.length - 1,
    );
    if (STAGES[nextStageIdx].key === 'embed-location' && embedLocation.key === 'default') {
      nextStageIdx += 1;
    }
    this.currentStage = STAGES[nextStageIdx];
  };

  @action
  prevStage = () => {
    const { currentStage, embedLocation } = this;
    let prevStageIdx = Math.min(
      STAGES.findIndex(item => currentStage.key === item.key) - 1,
      0,
    );
    if (STAGES[prevStageIdx].key === 'embed-location' && embedLocation.key === 'default') {
      prevStageIdx -= 1;
    }
    this.currentStage = STAGES[prevStageIdx];
  };

  @action
  canBypassStage = (stage) => () => {
    const {
      isLoading,
      embedPage,
      emailProvider,
    } = this;
    if (isLoading) {
      return false;
    }
    switch (stage.key) {
      case STAGES[0]:
        return true;
      case STAGES[1]:
        return embedPage && embedPage.length > 0;
      case STAGES[2]:
        return emailProvider;
      default:
        return false;
    }
  };

  @action
  onSwitchNextPage = (currentStage) => () =>  {
    if (!this.canBypassStage(currentStage)) {
    } else {
      this.nextStage();
    }
  };

  @action
  handleChangeSelect = ({ value }, name) => {
    switch (name) {
      case EMBED_LOCATION:
        this[name] = EMBED_LOCATIONS.find(item => item.key === value);
        break;
      case EMAIL_PROVIDER:
        this[name] = EMAIL_PROVIDERS.find(item => item.key === value);
        break;
      default:
        return;
    }
  };

  @action
  onClickEmailProviders = (item) => () => {
    this.emailProvider = item;
  };

  render() {
    const { className } = this.props;
    const {
      currentStage,
      embedLocation,
      embedPage,
      emailProvider,
    } = this;

    return (
      <Fragment>
        <div className={`email-campaign ${className || ''}`}>
          <ReactTooltip
            effect="solid"
          />
          <div className="workspace">
            <Progress
              className="embed-progress"
              value={currentStage.completionPercentage}
            />
            <div className={`embed-engine ${currentStage.key !== 'embed-engine' && 'hidden'}`}>
              <h5 className="embed-title">Where do you want to embed your video?</h5>
              <div className="embed-grid">
                <div className="row embed-group">
                  <SelectFormGroup
                    handler={this.handleChangeSelect}
                    label='Embed Locations'
                    list={EMBED_LOCATIONS}
                    placeholder={embedLocation.value}
                    name='embedLocation'
                    valueHolder={{
                      error: '',
                      value: '',
                      type: '',
                    }}
                  />
                </div>
                <div className="row embed-group">
                  <FormCheckboxField
                    label="Preload"
                    value
                  />
                </div>
              </div>
              <div className={embedLocation.key === 'default' ? 'hidden' : 'embed-details'}>
                {
                  embedLocation.key === 'wordpress'
                    ? (
                      <span className="embed-line">
                      Click here to install the
                        <a href="https://cdn.vidcloud.io/wp/vr.zip">wp</a>
                        plugin.
                      </span>
                    )
                    : null
                }
                <span className="embed-line">{embedLocation.prompt}</span>
              </div>
            </div>
            <div className={`embed-location ${currentStage.key !== 'embed-location' && 'hidden'}`}>
              <h5 className="embed-title">URL Link to your page with your embedded video</h5>
              <FormTextField/>
            </div>
            <div className={`service-provider ${currentStage.key !== 'service-provider' && 'hidden'}`}>
              <ul className="service-provider-inner">
                <li className="service-provider-step">
                  <SelectFormGroup
                    handler={this.handleChangeSelect}
                    label='Select your Email Service Provider'
                    list={EMAIL_PROVIDERS}
                    placeholder={emailProvider.value}
                    name='emailProvider'
                    valueHolder={{
                      error: '',
                      value: '',
                      type: '',
                    }}
                  />
                </li>
                <li className={`service-provider-step ${!emailProvider ? 'hidden' : ''}`}>
                  <span>Copy & Paste this PersonalizedLink™ into your email campaign</span>
                  <FormTextField/>
                </li>
                <li className={`service-provider-step ${!emailProvider ? 'hidden' : ''}`}>
                  <span>Send your Personalized email campaign</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="controls">
            <button
              className={`go-button back ${currentStage.key === STAGES[0].key ? 'hidden' : ''}`}
              onClick={this.prevStage}
            >
              Back
            </button>
            <button
              className={`go-button next ${this.canBypassStage(currentStage) ? '' : 'inactive'}`}
              onClick={this.onSwitchNextPage(currentStage)}
            >
              {currentStage.key === STAGES[STAGES.length - 1].key ? 'Done' : 'Next'}
            </button>
          </div>
        </div>
      </Fragment>
    );
  }
}
