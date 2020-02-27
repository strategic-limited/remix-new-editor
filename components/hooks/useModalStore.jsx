import useStores from './useStores';

export default () => {
  const { modalStore } = useStores();
  return modalStore;
};
