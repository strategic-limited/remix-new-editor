import useStores from './useStores';

export default function useModalStore() {
  const { modalStore } = useStores();
  return modalStore;
}
