<?php
/**
 * Title: Footer
 * Slug: vrankly/footer
 * Categories: footer
 * Block Types: core/template-part/footer
 * Inserter: no
 *
 * @package Vrankly
 */

?>
<!-- wp:group {"align":"full","className":"vr-footer","style":{"spacing":{"padding":{"top":"var:preset|spacing|70","bottom":"var:preset|spacing|50"},"blockGap":"var:preset|spacing|70"}},"textColor":"paper","backgroundColor":"ink","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull vr-footer has-paper-color has-text-color has-ink-background-color has-background" style="padding-top:var(--wp--preset--spacing--70);padding-bottom:var(--wp--preset--spacing--50)">
<!-- wp:columns {"align":"wide","style":{"spacing":{"blockGap":{"top":"var:preset|spacing|60","left":"var:preset|spacing|60"}}}} -->
<div class="wp-block-columns alignwide">
<!-- wp:column {"width":"40%"} -->
<div class="wp-block-column" style="flex-basis:40%">
<!-- wp:site-title {"level":0,"className":"vr-logo"} /-->
<!-- wp:paragraph {"textColor":"muted-dark"} -->
<p class="has-muted-dark-color has-text-color">SEO, Google Ads, Shopify and AI automation for businesses that want more of the right customers.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:heading {"level":4,"textColor":"muted-dark","fontSize":"small"} -->
<h4 class="wp-block-heading has-muted-dark-color has-text-color has-small-font-size">Explore</h4>
<!-- /wp:heading -->
<!-- wp:list {"className":"vr-footer-links is-style-none"} -->
<ul class="wp-block-list vr-footer-links is-style-none">
<!-- wp:list-item -->
<li><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>">Services</a></li>
<!-- /wp:list-item -->
<!-- wp:list-item -->
<li><a href="<?php echo esc_url( home_url( '/work/' ) ); ?>">Work</a></li>
<!-- /wp:list-item -->
<!-- wp:list-item -->
<li><a href="<?php echo esc_url( home_url( '/about/' ) ); ?>">About</a></li>
<!-- /wp:list-item -->
<!-- wp:list-item -->
<li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Contact</a></li>
<!-- /wp:list-item -->
</ul>
<!-- /wp:list -->
</div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:heading {"level":4,"textColor":"muted-dark","fontSize":"small"} -->
<h4 class="wp-block-heading has-muted-dark-color has-text-color has-small-font-size">Contact</h4>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p><a href="mailto:contact@vrankly.com">contact@vrankly.com</a></p>
<!-- /wp:paragraph -->
<!-- wp:group {"className":"vr-slot is-dark","style":{"border":{"radius":"20px","width":"1px"},"spacing":{"padding":{"top":"var:preset|spacing|50","right":"var:preset|spacing|50","bottom":"var:preset|spacing|50","left":"var:preset|spacing|50"},"blockGap":"var:preset|spacing|30"}},"layout":{"type":"flex","orientation":"vertical","justifyContent":"stretch"}} -->
<div class="wp-block-group vr-slot is-dark" style="border-width:1px;border-radius:20px;padding-top:var(--wp--preset--spacing--50);padding-right:var(--wp--preset--spacing--50);padding-bottom:var(--wp--preset--spacing--50);padding-left:var(--wp--preset--spacing--50)">
<!-- wp:paragraph {"className":"vr-eyebrow","style":{"typography":{"fontWeight":"600","textTransform":"uppercase","letterSpacing":"0.08em"}},"textColor":"lime","fontSize":"small"} -->
<p style="font-weight:600;letter-spacing:0.08em;text-transform:uppercase" class="vr-eyebrow has-lime-color has-text-color has-small-font-size">To fill in: links</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"textColor":"muted-dark","fontSize":"small"} -->
<p class="has-muted-dark-color has-text-color has-small-font-size">Add WhatsApp, phone and LinkedIn links here.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
<!-- wp:group {"align":"wide","layout":{"type":"flex","justifyContent":"space-between"}} -->
<div class="wp-block-group alignwide">
<!-- wp:paragraph {"textColor":"muted-dark","fontSize":"small"} -->
<p class="has-muted-dark-color has-text-color has-small-font-size">© <?php echo esc_html( gmdate( 'Y' ) ); ?> Vrankly. All rights reserved.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:group -->
