/* Vrankly: fade sections in as they scroll into view. Skipped for reduced motion or old browsers. */
( function () {
	'use strict';
	if ( ! ( 'IntersectionObserver' in window ) ) {
		return;
	}
	if ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
		return;
	}
	var targets = document.querySelectorAll(
		'main section > .wp-block-group, main section > .wp-block-columns, .vr-card, .vr-step, .vr-slot'
	);
	if ( ! targets.length ) {
		return;
	}
	var observer = new IntersectionObserver(
		function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					entry.target.classList.add( 'is-in' );
					observer.unobserve( entry.target );
				}
			} );
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
	);
	var viewport = window.innerHeight;
	targets.forEach( function ( el ) {
		// Leave anything already on screen alone, so the first paint never flickers.
		if ( el.closest( '.vr-hero' ) || el.getBoundingClientRect().top < viewport ) {
			return;
		}
		el.classList.add( 'vr-rv' );
		observer.observe( el );
	} );
} )();
