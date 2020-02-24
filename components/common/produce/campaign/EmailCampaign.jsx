import React, { Component, Fragment } from 'react';
import { Progress, Input } from 'reactstrap';
import ReactTooltip from 'react-tooltip';

import PropTypes from '../../../../lib/PropTypes';
import FormTextField from "../../../form/FormTextField";
import FormCheckboxField from "../../../form/FormCheckboxField";
import { STAGES, EMBED_LOCATIONS, EMAIL_PROVIDERS } from '../../../../lib/consts';

export default class EmailCampaign extends Component {
  static propTypes = {
    className: PropTypes.string,
    onCampaignFinished: PropTypes.func,
  };

  state = {
    currentStage: STAGES[0],
    embedLocation: EMBED_LOCATIONS[0],
    embedPage: '',
    emailProvider: null,
  };

  nextStage() {
    const { currentStage, embedLocation } = this.state;
    let nextStageIdx = Math.min(
      STAGES.findIndex(item => currentStage.key === item.key) + 1,
      STAGES.length - 1,
    );
    if (STAGES[nextStageIdx].key === 'embed-location' && embedLocation.key === 'default') {
      nextStageIdx += 1;
    }
    this.setState({ currentStage: STAGES[nextStageIdx] });
  }

  prevStage() {
    const { currentStage, embedLocation } = this.state;
    let prevStageIdx = Math.min(
      STAGES.findIndex(item => currentStage.key === item.key) - 1,
      0,
    );
    if (STAGES[prevStageIdx].key === 'embed-location' && embedLocation.key === 'default') {
      prevStageIdx -= 1;
    }
    this.setState({ currentStage: STAGES[prevStageIdx] });
  }

  canBypassStage(stage) {
    const {
      isLoading,
      embedPage,
      emailProvider,
    } = this.state;
    if (isLoading) {
      return false;
    }
    switch (stage.key) {
      case 'embed-engine':
        return true;
      case 'embed-location':
        return embedPage && embedPage.length > 0;
      case 'service-provider':
        return emailProvider;
      default:
        return false;
    }
  }

  render() {
    const { className, onCampaignFinished } = this.props;
    const {
      currentStage,
      embedLocation,
      embedPage,
      emailProvider,
    } = this.state;

    return (
      <Fragment>
        <div className={`email-campaign ${className}`}>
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
                  <label className="cell" htmlFor="embed-location-select">Embed Location</label>
                  <select
                    className="cell"
                    name="select"
                    id="embed-location-select"
                    value={embedLocation.key}
                    onChange={({ target: { value } }) => this.setState({
                      embedLocation: EMBED_LOCATIONS.find(item => item.key === value),
                    })}
                  >
                    {EMBED_LOCATIONS.map(
                      ({ key, label }, idx) => <option key={idx} value={key}>{label}</option>,
                    )}
                  </select>
                </div>
                <div className="row embed-group">
                  <FormCheckboxField
                    label="Preload"
                    value={true}
                  />
                </div>
                <div className="row embed-group">
                  <FormCheckboxField
                    label="Autoplay"
                    value={false}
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
              <FormTextField />
            </div>
            <div className={`service-provider ${currentStage.key !== 'service-provider' && 'hidden'}`}>
              <ul className="service-provider-inner">
                <li className="service-provider-step">
                  <span>Select your Email Service Provider</span>
                  <ul className="providers-list">
                    {EMAIL_PROVIDERS.map((item, idx) => (
                      <li
                        className={`provider-item ${emailProvider && emailProvider.key === item.key && 'selected'}`}
                        key={idx}
                        onClick={() => this.setState({ emailProvider: item })}
                        data-tip={item.label}
                      >
                        <img src={item.image} alt={item.label} />
                      </li>
                    ))}
                  </ul>
                </li>
                <li className={`service-provider-step ${!emailProvider ? 'hidden' : ''}`}>
                  <span>Copy & Paste this PersonalizedLink™ into your email campaign</span>
                  <FormTextField />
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
              onClick={() => this.prevStage()}
            >
              Back
            </button>
            <button
              className={`go-button next ${this.canBypassStage(currentStage) ? '' : 'inactive'}`}
              onClick={() => {
                if (!this.canBypassStage(currentStage)) {
                  return;
                }
                if (currentStage.key === STAGES[STAGES.length - 1].key) {
                  onCampaignFinished();
                } else {
                  this.nextStage();
                }
              }}
            >
              {currentStage.key === STAGES[STAGES.length - 1].key ? 'Done' : 'Next'}
            </button>
          </div>
        </div>
      </Fragment>
    );
  }
}
