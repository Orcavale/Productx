const header = document.querySelector<HTMLElement>('.site-header');
const dock = document.querySelector<HTMLElement>('.dock');
const button = document.querySelector<HTMLButtonElement>('.menu-button');
const links = document.querySelector<HTMLElement>('.links');
const indicator = document.querySelector<HTMLElement>('.indicator');
const mobile = window.matchMedia('(max-width: 720px)');

const isMenuOpen = () => button?.getAttribute('aria-expanded') === 'true';

function setMenu(open: boolean) {
	button?.setAttribute('aria-expanded', String(open));
	button?.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
	dock?.classList.toggle('open', open);
}

function activeLink() {
	return links?.querySelector<HTMLElement>('a[aria-current="page"]') ?? null;
}

function placeIndicator(link: HTMLElement | null) {
	if (!indicator) return;
	if (!link || mobile.matches) {
		indicator.style.opacity = '0';
		return;
	}

	const linksBounds = links?.getBoundingClientRect();
	const linkBounds = link.getBoundingClientRect();
	if (!linksBounds) return;

	indicator.style.setProperty('--x', `${linkBounds.left - linksBounds.left}px`);
	indicator.style.setProperty('--w', `${linkBounds.width}px`);
	indicator.style.opacity = '1';
}

button?.addEventListener('click', () => setMenu(!isMenuOpen()));

dock?.querySelectorAll<HTMLAnchorElement>('.panel a').forEach((link) => {
	link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && isMenuOpen()) {
		setMenu(false);
		button?.focus();
	}
});

document.addEventListener('click', (event) => {
	if (isMenuOpen() && dock && event.target instanceof Node && !dock.contains(event.target)) {
		setMenu(false);
	}
});

links?.querySelectorAll<HTMLElement>('a').forEach((link) => {
	link.addEventListener('mouseenter', () => placeIndicator(link));
	link.addEventListener('focus', () => placeIndicator(link));
});

links?.addEventListener('mouseleave', () => placeIndicator(activeLink()));
links?.addEventListener('focusout', () => placeIndicator(activeLink()));
window.addEventListener('resize', () => placeIndicator(activeLink()));
mobile.addEventListener('change', () => {
	setMenu(false);
	placeIndicator(activeLink());
});

requestAnimationFrame(() => placeIndicator(activeLink()));
document.fonts?.ready.then(() => placeIndicator(activeLink()));

let lastScrollY = window.scrollY;
let scrollScheduled = false;
let idleTimer: number | undefined;

window.addEventListener(
	'scroll',
	() => {
		window.clearTimeout(idleTimer);
		idleTimer = window.setTimeout(() => header?.classList.remove('hidden'), 150);

		if (scrollScheduled) return;
		scrollScheduled = true;

		requestAnimationFrame(() => {
			const currentScrollY = window.scrollY;
			const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
			dock?.style.setProperty('--progress', String(maxScrollY > 0 ? currentScrollY / maxScrollY : 0));

			header?.classList.toggle('scrolled', currentScrollY > 8);

			if (currentScrollY <= 8 || currentScrollY < lastScrollY - 4) {
				header?.classList.remove('hidden');
			} else if (
				currentScrollY > lastScrollY + 4 &&
				!isMenuOpen() &&
				!dock?.matches(':focus-within')
			) {
				header?.classList.add('hidden');
			}

			lastScrollY = currentScrollY;
			scrollScheduled = false;
		});
	},
	{ passive: true },
);
