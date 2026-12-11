<?php
/**
 * Title: Hero
 * Slug: vrankly/hero
 * Categories: vrankly-sections
 *
 * @package Vrankly
 */

?>
<!-- wp:group {"tagName":"section","align":"full","className":"vr-hero","style":{"spacing":{"padding":{"top":"var:preset|spacing|80","bottom":"var:preset|spacing|80"},"blockGap":"var:preset|spacing|60"}},"layout":{"type":"constrained"}} -->
<section class="wp-block-group alignfull vr-hero" style="padding-top:var(--wp--preset--spacing--80);padding-bottom:var(--wp--preset--spacing--80)">
<!-- wp:html -->
<div class="vr-gridbg" aria-hidden="true"></div>
<!-- /wp:html -->
<!-- wp:columns {"align":"wide","verticalAlignment":"center","className":"vr-hero-cols","style":{"spacing":{"blockGap":{"top":"var:preset|spacing|70","left":"var:preset|spacing|70"}}}} -->
<div class="wp-block-columns alignwide are-vertically-aligned-center vr-hero-cols">
<!-- wp:column {"verticalAlignment":"center","width":"56%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:56%">
<!-- wp:paragraph {"className":"vr-pill","textColor":"muted","fontSize":"small"} -->
<p class="vr-pill has-muted-color has-text-color has-small-font-size">SEO · AEO · Google Ads · AI automation</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1,"className":"vr-grad"} -->
<h1 class="wp-block-heading vr-grad">We make brands <mark>impossible to miss</mark>.</h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"textColor":"muted","fontSize":"large"} -->
<p class="has-muted-color has-text-color has-large-font-size">Vrankly is an SEO and digital growth agency. We get you found on Google and in AI answers, run ads that pay back, and automate the follow-up so no lead goes cold.</p>
<!-- /wp:paragraph -->
<!-- wp:buttons {"className":"vr-hero-btns","style":{"spacing":{"margin":{"top":"var:preset|spacing|50"}}}} -->
<div class="wp-block-buttons vr-hero-btns" style="margin-top:var(--wp--preset--spacing--50)">
<!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#get-audit">Get a growth audit</a></div>
<!-- /wp:button -->
<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Explore services</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
<!-- wp:html -->
<ul class="vr-trust"><li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>Founder-led</li><li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>Reports from your own GA4 and Search Console</li><li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>Account-safe methods</li></ul>
<!-- /wp:html -->
</div>
<!-- /wp:column -->
<!-- wp:column {"verticalAlignment":"center","width":"44%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:44%">
<!-- wp:group {"className":"vr-card vr-formcard","style":{"border":{"radius":"20px","width":"1px"},"spacing":{"padding":{"top":"var:preset|spacing|50","right":"var:preset|spacing|50","bottom":"var:preset|spacing|50","left":"var:preset|spacing|50"},"blockGap":"var:preset|spacing|30"}},"borderColor":"line","backgroundColor":"surface","layout":{"type":"flex","orientation":"vertical","justifyContent":"stretch"}} -->
<div class="wp-block-group vr-card vr-formcard has-border-color has-line-border-color has-surface-background-color has-background" style="border-width:1px;border-radius:20px;padding-top:var(--wp--preset--spacing--50);padding-right:var(--wp--preset--spacing--50);padding-bottom:var(--wp--preset--spacing--50);padding-left:var(--wp--preset--spacing--50)">
<!-- wp:html -->
<span id="get-audit" class="vr-anchor"></span>
<!-- /wp:html -->
<!-- wp:paragraph {"className":"vr-kicker","textColor":"cyan","fontSize":"small"} -->
<p class="vr-kicker has-cyan-color has-text-color has-small-font-size">Growth audit</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"fontSize":"x-large"} -->
<h2 class="wp-block-heading has-x-large-font-size">Where is your growth leaking?</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"textColor":"muted","fontSize":"small"} -->
<p class="has-muted-color has-text-color has-small-font-size">Four fields. We look at your site, ads and lead flow, then reply within one working day with where we'd start.</p>
<!-- /wp:paragraph -->
<!-- wp:shortcode -->
[vrankly_lead_form variant="compact"]
<!-- /wp:shortcode -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</section>
<!-- /wp:group -->
