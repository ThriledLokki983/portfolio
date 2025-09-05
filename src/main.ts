import './styles/base.scss';
import './components/toggle.ts';
import { headerContent } from './components/header.ts';
import { introContent } from './components/home.ts';
import { navigation } from './components/navigation.ts';
import { projectsPage } from './components/projects.ts';
import { experiencePage } from './components/experiences.ts';
import { aboutPage } from './components/about.ts';
import { contactPage } from './components/contact.ts';
import Renderer from './components/utils.ts';

const renderer = new Renderer();

// document.querySelector<HTMLDivElement>('#app')!.innerHTML = ``;
renderer.render('header', headerContent);
renderer.render('home', introContent);
renderer.renderWithEvent('nav', navigation(), 'click', (e: Event) => {
  const target = e.target as HTMLElement;
  if (target.tagName === 'A') {
    const links = document.querySelectorAll('.nav__link');
    links.forEach(link => link.setAttribute('aria-selected', 'false'));
    target.setAttribute('aria-selected', 'true');
    // const id = target.getAttribute('id') as string || '';
    // const element = document.querySelector(`#${id}`);
    // if (element) {
    //   element.scrollIntoView({ behavior: 'smooth' });
    // }
  }
});
renderer.render('projects', projectsPage());
renderer.render('experience', experiencePage());
renderer.render('about', aboutPage());
renderer.render('contact', contactPage());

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
