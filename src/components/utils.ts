// A function that will take an id and a content and renders it
class Renderer {
	constructor() {}

	render(id: string, content: string) {
		const container = document.getElementById(id);

		if (!container) {
			console.error(`Element with id "${id}" not found.`);
			return;
		}

		container.innerHTML = content;
	}

	clear(id: string) {
		const container = document.querySelector(`#${id}`);

		if (!container) {
			console.error(`Element with id "${id}" not found.`);
			return;
		}

		container.innerHTML = '';
	}
};

export default Renderer;