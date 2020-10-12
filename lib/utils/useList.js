import React from 'react';
import { CONTENT } from '../constants/lists';

const initialList = {
  items: [],
  isLoading: true,
  page: 1,
  hasMoreData: true,
  content: null,
  filter: null,
  orderBy: -1,
  query: '',
  source: '',
};
const listReducer = (state, action) => {
  if (!action) {
    return state;
  }
  switch (action.type) {
    case 'ADD_ITEMS': {
      // state.items = [...state.items, ...action.value];
      return { ...state, items: [...state.items, ...action.value] };
    }
    case 'SET_CONTENT': {
      // state.items = [...state.items, ...action.value];
      return { ...state, content: CONTENT[action.value] };
    }
    case 'INCREASE_PAGE': {
      state.page += 1;
      return state;
    }
    case 'SET_LOADING': {
      return { ...state, isLoading: action.value };
    }
    case 'SET_QUERY': {
      return { ...initialList, content: state.content, query: action.value };
    }
    case 'SET_FILTER': {
      state.filter = action.value;
      return state;
    }
    case 'SET_SOME_OPTIONS': {
      action.value.forEach((newProp) => {
        if (newProp.key === 'items') {
          state.items = [state.items, ...action.value];
        } else {
          state[newProp.key] = newProp.value;
        }
      });
      return state;
    }
    case 'SET_HAS_MORE': {
      state.hasMoreData = action.value;
      return state;
    }
    case 'SET_INITIAL_SOURCE': {
      return { ...initialList, content: state.content, source: action.value };
    }
    case 'SET_SOURCE': {
      return { ...state, source: action.value };
    }
    case 'SET_INITIAL': {
      return initialList;
    }
    default:
      return state;
  }
};

export default () => React.useReducer((state, action) => listReducer(state, action), initialList);
