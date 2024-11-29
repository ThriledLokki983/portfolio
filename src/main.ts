import './styles/base.scss';
import { headerContent } from './components/header.ts';
import Renderer from './components/utils.ts';

const renderer = new Renderer();

// document.querySelector<HTMLDivElement>('#app')!.innerHTML = ``;
renderer.render('header', headerContent);

const switcher = document.querySelector('#theme-switcher')
const doc = document.firstElementChild

if (switcher) {
  switcher.addEventListener('input', e =>
    setTheme((e.target as HTMLInputElement).value))
}

const setTheme = (theme: string) => {
  if (doc) {
    doc.setAttribute('color-scheme', theme)
  }
}
