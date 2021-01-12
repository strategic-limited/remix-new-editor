import React, { useState } from 'react';
import SVGInline from 'react-svg-inline';

import { TEMPLATES_MENU_ITEMS } from '../lib/constants/ui';
import useCommonStore from './hooks/useCommonStore';

import UserBox from './common/user/UserBox';
import Menu from './common/Menu';

import logo from '../public/static/svgImages/header/logo-2.svg';
import searchIcon from '../public/static/images/search.svg';
import clearIcon from '../public/static/svgImages/close.svg';
import videoIcon from '../public/static/images/toolbar/video.svg';
import imageIcon from '../public/static/images/toolbar/image-2.svg';

const templatesSelect = {
  myVideos: {
    title: 'My Videos',
    value: 'myVideos',
  },
  templateClub: {
    title: 'Template Club',
    value: 'templateClub',
  },
};

const ListHeader = React.memo(() => {
  const [search, setSearch] = useState('');
  const [templateVideo, setTemplateVideo] = useState(false);
  const [templateImage, setTemplateImage] = useState(false);
  const [select, setSelect] = useState(templatesSelect.myVideos);

  const common = useCommonStore();

  const onChange = value => {
    Object.keys(templatesSelect).forEach(key => {
      if (templatesSelect[key].value === value) {
        setSelect(templatesSelect[key]);
      }
    });
  };

  return (
    <div className="templates-header">
      <div className="templates-header__left">
        <SVGInline
          className="templates-header__logo"
          classSuffix=""
          svg={logo}
          cleanup={['title']}
        />
      </div>

      <div className="templates-header__right">
        <div className="templates-header__search">
          <SVGInline
            className="templates-header__search-icon"
            classSuffix=""
            svg={searchIcon}
            cleanup={['title']}
          />
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            className="templates-header__input"
            type="text"
            placeholder="Search Templates ..."
          />
          <div className="templates-header__block">
            <SVGInline
              component="button"
              className="templates-header__search-clear"
              classSuffix=""
              svg={clearIcon}
              cleanup={['title']}
              onClick={() => setSearch('')}
            />
            <label className="templates-header__checkbox-label">
              <input
                className="templates-header__checkbox"
                type="checkbox"
                checked={templateVideo}
                onChange={event => setTemplateVideo(event.target.checked)}
              />
              <SVGInline
                className="templates-header__template-icon"
                classSuffix=""
                svg={videoIcon}
                cleanup={['title']}
              />
            </label>
            <label className="templates-header__checkbox-label">
              <input
                className="templates-header__checkbox"
                type="checkbox"
                checked={templateImage}
                onChange={event => setTemplateImage(event.target.checked)}
              />
              <SVGInline
                className="templates-header__template-icon"
                classSuffix=""
                svg={imageIcon}
                cleanup={['title']}
              />
            </label>
          </div>
        </div>

        <button className="templates-header__create">
          <span className="templates-header__create-icon" />
          <span>Create a new Project</span>
        </button>

        <Menu
          toggleElement={select.title}
          items={Object.values(templatesSelect)}
          useButton
          className="templates-header__select"
          onClick={onChange}
        />

        <Menu
          toggleElement={<UserBox greeting={false} />}
          items={TEMPLATES_MENU_ITEMS(common)}
          className="templates-header__user"
          lineDropIcon
          needEndIcon
        />
      </div>
    </div>
  );
});

export default ListHeader;
