import {useState} from 'react';

export default function useModal() {
  const [isVisible, setIsVisible] = useState(false);

  const hide = () => {
    setIsVisible(false);
  };

  const show = () => {
    setIsVisible(true);
  };

  return {isVisible, hide, show};
}
