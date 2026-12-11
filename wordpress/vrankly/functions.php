<?php
/**
 * Vrankly theme functions.
 *
 * @package Vrankly
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Theme supports and editor styles.
 */
function vrankly_setup() {
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_editor_style( 'style.css' );
	remove_theme_support( 'core-block-patterns' );
}
add_action( 'after_setup_theme', 'vrankly_setup' );

/**
 * Front-end stylesheet. Block themes do not load style.css on their own.
 */
function vrankly_enqueue_styles() {
	wp_enqueue_style(
		'vrankly-style',
		get_stylesheet_uri(),
		array(),
		wp_get_theme()->get( 'Version' )
	);
}
add_action( 'wp_enqueue_scripts', 'vrankly_enqueue_styles' );

/**
 * Scroll-reveal. Content stays visible if the script never runs.
 */
function vrankly_enqueue_scripts() {
	wp_enqueue_script(
		'vrankly-reveal',
		get_theme_file_uri( 'assets/js/reveal.js' ),
		array(),
		wp_get_theme()->get( 'Version' ),
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
}
add_action( 'wp_enqueue_scripts', 'vrankly_enqueue_scripts' );

/**
 * Preload the two variable fonts used above the fold.
 */
function vrankly_preload_fonts() {
	$fonts = array( 'syne-variable.woff2', 'inter-variable.woff2' );
	foreach ( $fonts as $font ) {
		printf(
			'<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n",
			esc_url( get_theme_file_uri( 'assets/fonts/' . $font ) )
		);
	}
}
add_action( 'wp_head', 'vrankly_preload_fonts', 1 );

/**
 * Pattern categories so the theme's sections are easy to find in the inserter.
 */
function vrankly_pattern_categories() {
	register_block_pattern_category(
		'vrankly-sections',
		array( 'label' => __( 'Vrankly sections', 'vrankly' ) )
	);
	register_block_pattern_category(
		'vrankly-pages',
		array( 'label' => __( 'Vrankly pages', 'vrankly' ) )
	);
}
add_action( 'init', 'vrankly_pattern_categories' );

require_once get_theme_file_path( 'inc/seo.php' );
require_once get_theme_file_path( 'inc/leads.php' );
