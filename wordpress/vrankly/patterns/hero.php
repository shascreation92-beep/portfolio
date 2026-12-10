<?php
/**
 * Title: Hero
 * Slug: vrankly/hero
 * Categories: vrankly-sections
 *
 * @package Vrankly
 */

?>
<!-- wp:group {"tagName":"section","align":"full","style":{"spacing":{"padding":{"top":"var:preset|spacing|70","bottom":"var:preset|spacing|70"},"blockGap":"var:preset|spacing|60"}},"layout":{"type":"constrained"}} -->
<section class="wp-block-group alignfull" style="padding-top:var(--wp--preset--spacing--70);padding-bottom:var(--wp--preset--spacing--70)">
<!-- wp:columns {"align":"wide","verticalAlignment":"center","className":"vr-hero-cols","style":{"spacing":{"blockGap":{"top":"var:preset|spacing|70","left":"var:preset|spacing|70"}}}} -->
<div class="wp-block-columns alignwide are-vertically-aligned-center vr-hero-cols">
<!-- wp:column {"verticalAlignment":"center","width":"58%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:58%">
<!-- wp:paragraph {"className":"vr-eyebrow","style":{"typography":{"fontWeight":"600","textTransform":"uppercase","letterSpacing":"0.08em"}},"textColor":"accent","fontSize":"small"} -->
<p style="font-weight:600;letter-spacing:0.08em;text-transform:uppercase" class="vr-eyebrow has-accent-color has-text-color has-small-font-size">SEO · Google Ads · AI automation</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1,"className":"vr-mark"} -->
<h1 class="wp-block-heading vr-mark">Rank on Google and in AI answers. Turn that traffic into <mark>booked calls</mark>.</h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"textColor":"muted","fontSize":"large"} -->
<p class="has-muted-color has-text-color has-large-font-size">Vrankly is a founder-led SEO and digital growth agency. We handle search, paid ads, Shopify and WordPress builds, and the automation that follows up with every lead.</p>
<!-- /wp:paragraph -->
<!-- wp:buttons {"style":{"spacing":{"margin":{"top":"var:preset|spacing|50"}}}} -->
<div class="wp-block-buttons" style="margin-top:var(--wp--preset--spacing--50)">
<!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Start a project</a></div>
<!-- /wp:button -->
<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/services/' ) ); ?>">See services</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div>
<!-- /wp:column -->
<!-- wp:column {"verticalAlignment":"center","width":"42%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:42%">
<!-- wp:image {"sizeSlug":"large","linkDestination":"none","className":"vr-photo"} -->
<figure class="wp-block-image size-large vr-photo"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/images/founder.webp' ) ); ?>" alt="Faizan Cheena, founder of Vrankly"/></figure>
<!-- /wp:image -->
<!-- wp:paragraph {"textColor":"muted","fontSize":"small"} -->
<p class="has-muted-color has-text-color has-small-font-size"><strong>Faizan Cheena</strong> · Founder, Vrankly</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</section>
<!-- /wp:group -->
