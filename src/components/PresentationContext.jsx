import { createContext, useContext } from 'react';

export const PresentationContext = createContext({
  isPresenting: false,
  currentSlide: 0,
  totalSlides: 12,
  enterPresenterMode: () => {},
  exitPresenterMode: () => {},
  goToSlide: () => {},
});

export function usePresentation() {
  return useContext(PresentationContext);
}
