<?php
/**
 * SEO, AEO and GEO helpers.
 *
 * - Meta description, Open Graph and Twitter tags, only when no SEO plugin is active.
 * - Organization and WebSite JSON-LD, only when no SEO plugin is active.
 * - FAQPage JSON-LD built from the FAQ blocks actually shown on the page, so it always matches visible content.
 * - /llms.txt: a plain-text summary of the site for AI tools.
 *
 * No reviews, ratings or aggregate ratings are output anywhere.
 *
 * @package Vrankly
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Whether a dedicated SEO plugin is handling meta tags and site schema.
 *
 * @return bool
 */
function vrankly_seo_plugin_active() {
	$active = defined( 'WPSEO_VERSION' )            // Yoast SEO.
		|| defined( 'RANK_MATH_VERSION' )           // Rank Math.
		|| defined( 'SEOPRESS_VERSION' )            // SEOPress.
		|| defined( 'AIOSEO_VERSION' )              // All in One SEO.
		|| defined( 'THE_SEO_FRAMEWORK_VERSION' );  // The SEO Framework.

	/**
	 * Filters whether the theme should treat an SEO plugin as active.
	 *
	 * @param bool $active Detected state.
	 */
	return (bool) apply_filters( 'vrankly_seo_plugin_active', $active );
}

/**
 * Pages get an excerpt field, which the theme uses as the meta description.
 */
function vrankly_page_excerpts() {
	add_post_type_support( 'page', 'excerpt' );
}
add_action( 'init', 'vrankly_page_excerpts' );

/**
 * Plain text, whitespace collapsed, cut to a length on a word boundary.
 *
 * @param string $text   Raw text or HTML.
 * @param int    $length Max characters.
 * @return string
 */
function vrankly_clean_text( $text, $length = 160 ) {
	$text = wp_strip_all_tags( (string) $text, true );
	$text = trim( preg_replace( '/\s+/u', ' ', $text ) );
	if ( mb_strlen( $text ) <= $length ) {
		return $text;
	}
	$cut = mb_substr( $text, 0, $length - 1 );
	$cut = preg_replace( '/\s+\S*$/u', '', $cut );
	return rtrim( $cut, " ,.;:-" ) . '…';
}

/**
 * First real paragraph of rendered HTML (skips short labels like eyebrows and pills).
 *
 * @param string $html Rendered HTML.
 * @return string Plain text, or the whole text if no paragraph qualifies.
 */
function vrankly_first_paragraph( $html ) {
	if ( preg_match_all( '#<p\b[^>]*>(.*?)</p>#is', (string) $html, $m ) ) {
		foreach ( $m[1] as $p ) {
			$text = vrankly_clean_text( $p, 1000 );
			if ( mb_strlen( $text ) >= 60 && false === stripos( $text, 'To fill in' ) ) {
				return $text;
			}
		}
	}
	return (string) $html;
}

/**
 * Meta description for the current request.
 *
 * @return string
 */
function vrankly_meta_description() {
	$default = __( 'Vrankly is an SEO and digital growth agency: SEO, AEO and GEO, Google and Meta Ads, Shopify and WordPress builds, and AI automation that follows up with every lead.', 'vrankly' );
	$desc    = '';

	if ( is_front_page() || is_home() ) {
		$desc = $default;
	} elseif ( is_singular() ) {
		$post = get_queried_object();
		if ( $post instanceof WP_Post ) {
			if ( has_excerpt( $post ) ) {
				$desc = $post->post_excerpt;
			} else {
				$desc = vrankly_first_paragraph( do_blocks( $post->post_content ) );
			}
		}
	} elseif ( is_category() || is_tag() || is_tax() ) {
		$desc = term_description();
	}

	$desc = vrankly_clean_text( $desc ? $desc : $default );

	/**
	 * Filters the meta description.
	 *
	 * @param string $desc Description.
	 */
	return (string) apply_filters( 'vrankly_meta_description', $desc );
}

/**
 * Share image: featured image, then site icon, then the theme default.
 *
 * @return array{url:string,width:int,height:int}
 */
function vrankly_share_image() {
	if ( is_singular() && has_post_thumbnail() ) {
		$img = wp_get_attachment_image_src( get_post_thumbnail_id(), 'large' );
		if ( $img ) {
			return array( 'url' => $img[0], 'width' => (int) $img[1], 'height' => (int) $img[2] );
		}
	}
	return array(
		'url'    => get_theme_file_uri( 'assets/images/og-default.jpg' ),
		'width'  => 1200,
		'height' => 630,
	);
}

/**
 * Canonical URL for the current request (core prints the tag on singular views).
 *
 * @return string
 */
function vrankly_current_url() {
	if ( is_singular() ) {
		$url = wp_get_canonical_url();
		if ( $url ) {
			return $url;
		}
	}
	if ( is_front_page() ) {
		return home_url( '/' );
	}
	global $wp;
	return home_url( user_trailingslashit( $wp->request ) );
}

/**
 * Meta description, Open Graph and Twitter Card tags.
 */
function vrankly_output_meta() {
	if ( vrankly_seo_plugin_active() || is_404() || is_search() ) {
		return;
	}

	$desc  = vrankly_meta_description();
	$title = wp_get_document_title();
	$image = vrankly_share_image();
	$type  = is_singular( 'post' ) ? 'article' : 'website';

	$tags = array(
		array( 'name', 'description', $desc ),
		array( 'property', 'og:type', $type ),
		array( 'property', 'og:site_name', get_bloginfo( 'name' ) ),
		array( 'property', 'og:title', $title ),
		array( 'property', 'og:description', $desc ),
		array( 'property', 'og:url', vrankly_current_url() ),
		array( 'property', 'og:locale', get_locale() ),
		array( 'property', 'og:image', $image['url'] ),
		array( 'property', 'og:image:width', (string) $image['width'] ),
		array( 'property', 'og:image:height', (string) $image['height'] ),
		array( 'name', 'twitter:card', 'summary_large_image' ),
		array( 'name', 'twitter:title', $title ),
		array( 'name', 'twitter:description', $desc ),
		array( 'name', 'twitter:image', $image['url'] ),
	);

	if ( is_front_page() && ! is_singular() ) {
		printf( '<link rel="canonical" href="%s">' . "\n", esc_url( home_url( '/' ) ) );
	}

	foreach ( $tags as $tag ) {
		printf( '<meta %s="%s" content="%s">' . "\n", esc_attr( $tag[0] ), esc_attr( $tag[1] ), esc_attr( $tag[2] ) );
	}
}
add_action( 'wp_head', 'vrankly_output_meta', 2 );

/**
 * Services offered, used in the Organization schema and llms.txt.
 *
 * @return array<int,array{name:string,description:string}>
 */
function vrankly_services() {
	$services = array(
		array( 'name' => 'SEO, AEO and GEO', 'description' => 'Search engine optimization for Google, plus Answer Engine and Generative Engine Optimization for AI Overviews, ChatGPT and Perplexity.' ),
		array( 'name' => 'Google Ads and Meta Ads', 'description' => 'Google Search, Performance Max, Shopping, Facebook and Instagram campaigns built around conversion tracking.' ),
		array( 'name' => 'Web development, Shopify and AI automation', 'description' => 'Shopify, WordPress and custom websites, plus speed-to-lead and business automations with n8n, Make, Zapier and GoHighLevel.' ),
		array( 'name' => 'Content writing and copywriting', 'description' => 'SEO articles, pillar pages, landing page copy, ad creatives and email sequences.' ),
		array( 'name' => 'Virtual assistants and client handling', 'description' => 'Trained remote assistants for inbox, calendar, customer support and client onboarding.' ),
		array( 'name' => 'Calling agents, CCTV monitoring and data operations', 'description' => 'Inbound and outbound calling, remote CCTV monitoring, and data entry with daily reporting.' ),
	);

	/**
	 * Filters the list of services.
	 *
	 * @param array $services Services.
	 */
	return apply_filters( 'vrankly_services', $services );
}

/**
 * Organization and WebSite JSON-LD.
 */
function vrankly_output_site_schema() {
	if ( vrankly_seo_plugin_active() || ! ( is_front_page() || is_page() ) ) {
		return;
	}

	$home = home_url( '/' );
	$org  = array(
		'@type'       => 'Organization',
		'@id'         => $home . '#organization',
		'name'        => get_bloginfo( 'name' ),
		'url'         => $home,
		'description' => __( 'Vrankly is an SEO and digital growth agency offering SEO, AEO and GEO, Google and Meta Ads, Shopify and WordPress development, and AI automation.', 'vrankly' ),
		'email'       => 'contact@vrankly.com',
		'founder'     => array(
			'@type' => 'Person',
			'name'  => 'Faizan Cheena',
		),
		'knowsAbout'  => array( 'Search engine optimization', 'Answer engine optimization', 'Generative engine optimization', 'Google Ads', 'Meta Ads', 'Shopify', 'WordPress', 'Marketing automation', 'Lead generation' ),
		'makesOffer'  => array(),
	);

	foreach ( vrankly_services() as $service ) {
		$org['makesOffer'][] = array(
			'@type'       => 'Offer',
			'itemOffered' => array(
				'@type'       => 'Service',
				'name'        => $service['name'],
				'description' => $service['description'],
				'provider'    => array( '@id' => $home . '#organization' ),
			),
		);
	}

	$icon = get_site_icon_url( 512 );
	if ( $icon ) {
		$org['logo'] = $icon;
	}

	/**
	 * Filters the Organization schema. Add real profile URLs here as `sameAs`.
	 *
	 * @param array $org Organization data.
	 */
	$org = apply_filters( 'vrankly_schema_organization', $org );

	$graph = array(
		'@context' => 'https://schema.org',
		'@graph'   => array(
			$org,
			array(
				'@type'       => 'WebSite',
				'@id'         => $home . '#website',
				'url'         => $home,
				'name'        => get_bloginfo( 'name' ),
				'description' => get_bloginfo( 'description' ),
				'publisher'   => array( '@id' => $home . '#organization' ),
				'inLanguage'  => get_bloginfo( 'language' ),
			),
		),
	);

	echo '<script type="application/ld+json">' . wp_json_encode( $graph, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n";
}
add_action( 'wp_head', 'vrankly_output_site_schema', 20 );

/**
 * Collects question/answer pairs from the FAQ (core/details) blocks rendered on the page.
 *
 * @param string $content Rendered block HTML.
 * @param array  $block   Parsed block.
 * @return string Unchanged HTML.
 */
function vrankly_collect_faq( $content, $block ) {
	global $vrankly_faq_items;

	if ( ! is_array( $vrankly_faq_items ) ) {
		$vrankly_faq_items = array();
	}

	if ( preg_match( '#<summary[^>]*>(.*?)</summary>(.*)</details>#s', $content, $m ) ) {
		$question = vrankly_clean_text( $m[1], 300 );
		$answer   = vrankly_clean_text( $m[2], 1000 );
		if ( '' !== $question && '' !== $answer ) {
			$vrankly_faq_items[ md5( $question ) ] = array( $question, $answer );
		}
	}

	return $content;
}
add_filter( 'render_block_core/details', 'vrankly_collect_faq', 10, 2 );

/**
 * FAQPage JSON-LD for the questions that were actually shown.
 */
function vrankly_output_faq_schema() {
	global $vrankly_faq_items;

	/**
	 * Filters whether the theme outputs FAQPage schema.
	 *
	 * @param bool $enabled Default true.
	 */
	if ( empty( $vrankly_faq_items ) || ! apply_filters( 'vrankly_faq_schema', true ) ) {
		return;
	}

	$entities = array();
	foreach ( $vrankly_faq_items as $item ) {
		$entities[] = array(
			'@type'          => 'Question',
			'name'           => $item[0],
			'acceptedAnswer' => array(
				'@type' => 'Answer',
				'text'  => $item[1],
			),
		);
	}

	$schema = array(
		'@context'   => 'https://schema.org',
		'@type'      => 'FAQPage',
		'mainEntity' => $entities,
	);

	echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n";
}
add_action( 'wp_footer', 'vrankly_output_faq_schema', 20 );

/**
 * Serves /llms.txt (unless a real llms.txt file exists in the web root, which the server serves first).
 */
function vrankly_llms_txt() {
	$path = wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
	$home = wp_parse_url( home_url( '/' ), PHP_URL_PATH );
	$home = $home ? $home : '/';

	if ( ! is_string( $path ) || trailingslashit( $home ) . 'llms.txt' !== $path ) {
		return;
	}

	/**
	 * Filters whether the theme serves /llms.txt.
	 *
	 * @param bool $enabled Default true.
	 */
	if ( ! apply_filters( 'vrankly_llms_txt', true ) ) {
		return;
	}

	$name  = get_bloginfo( 'name' );
	$lines = array();

	$lines[] = '# ' . $name;
	$lines[] = '';
	$lines[] = '> ' . vrankly_clean_text( __( 'Vrankly is an SEO and digital growth agency founded by Faizan Cheena. It helps businesses get found on Google and in AI answers, run Google and Meta ads, build Shopify and WordPress sites, and automate lead follow-up.', 'vrankly' ), 400 );
	$lines[] = '';
	$lines[] = 'Contact: contact@vrankly.com';
	$lines[] = '';
	$lines[] = '## Services';
	$lines[] = '';
	foreach ( vrankly_services() as $service ) {
		$lines[] = '- ' . $service['name'] . ': ' . $service['description'];
	}

	$pages = get_pages(
		array(
			'sort_column' => 'menu_order',
			'post_status' => 'publish',
		)
	);
	if ( $pages ) {
		$lines[] = '';
		$lines[] = '## Pages';
		$lines[] = '';
		$lines[] = '- [Home](' . home_url( '/' ) . ')';
		foreach ( $pages as $page ) {
			$summary = has_excerpt( $page ) ? ': ' . vrankly_clean_text( $page->post_excerpt, 200 ) : '';
			$lines[] = '- [' . get_the_title( $page ) . '](' . get_permalink( $page ) . ')' . $summary;
		}
	}

	$posts = get_posts(
		array(
			'numberposts' => 20,
			'post_status' => 'publish',
		)
	);
	if ( $posts ) {
		$lines[] = '';
		$lines[] = '## Articles';
		$lines[] = '';
		foreach ( $posts as $post ) {
			$lines[] = '- [' . get_the_title( $post ) . '](' . get_permalink( $post ) . ')';
		}
	}

	/**
	 * Filters the llms.txt lines.
	 *
	 * @param string[] $lines Lines.
	 */
	$lines = apply_filters( 'vrankly_llms_txt_lines', $lines );

	status_header( 200 );
	header( 'Content-Type: text/plain; charset=utf-8' );
	header( 'X-Robots-Tag: noindex' );
	echo implode( "\n", array_map( 'wp_strip_all_tags', $lines ) ) . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	exit;
}
add_action( 'template_redirect', 'vrankly_llms_txt', 0 );
