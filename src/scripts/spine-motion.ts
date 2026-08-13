import { animate, scroll } from "motion";

if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
	const spines = document.querySelectorAll<HTMLElement>(".section-spine");

	for (const spineEl of spines) {
		const signal = spineEl.querySelector<HTMLElement>(".section-spine__signal");
		if (!signal) continue;

		// Stop the CSS fallback loop before Motion One takes over — two
		// animations independently writing to the same `top` property
		// would otherwise fight each other every frame.
		signal.style.animation = "none";

		scroll(
			animate(signal, { top: ["-8rem", "100%"] }, { ease: "linear", duration: 1 }),
			{ target: spineEl },
		);
	}

	const orbitalGlows = document.querySelectorAll<HTMLElement>(".orbital-glow");

	for (const glow of orbitalGlows) {
		const restingOpacity = getComputedStyle(glow).opacity || "0.4";
		scroll(
			animate(
				glow,
				{ opacity: [String(Number(restingOpacity) * 0.35), restingOpacity] },
				{ ease: "linear", duration: 1 },
			),
			{ target: glow, offset: ["start end", "center center"] },
		);
	}
}
