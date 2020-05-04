import React from 'react';

import useUserStore from '../../hooks/useUserStore';

const Content = () => {
  const { isSuperAdmin } = useUserStore();

  return (
    <div className="stickers-content">
      {isSuperAdmin && <div className="stickers-content__item"></div>}
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
    </div>
  );
};

export default Content;
