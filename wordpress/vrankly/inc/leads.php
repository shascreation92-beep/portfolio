<?php
/**
 * Built-in lead form.
 *
 * [vrankly_lead_form variant="compact|full"]
 *
 * Every lead is saved under Leads in the admin (so nothing is lost if email fails),
 * emailed to the site admin, and optionally sent to a webhook (for example a GoHighLevel
 * inbound webhook) set under Settings → General → Lead webhook URL.
 *
 * Spam protection: honeypot field, signed minimum fill time, and a per-visitor rate limit.
 * The visitor's IP is never stored; only a short-lived hash is kept for rate limiting.
 *
 * @package Vrankly
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const VRANKLY_LEAD_MIN_SECONDS = 3;
const VRANKLY_LEAD_MAX_PER_10_MIN = 3;

/**
 * Leads post type (private, admin only).
 */
function vrankly_register_leads() {
	register_post_type(
		'vrankly_lead',
		array(
			'labels'          => array(
				'name'          => __( 'Leads', 'vrankly' ),
				'singular_name' => __( 'Lead', 'vrankly' ),
				'edit_item'     => __( 'Lead', 'vrankly' ),
				'search_items'  => __( 'Search leads', 'vrankly' ),
				'not_found'     => __( 'No leads yet.', 'vrankly' ),
			),
			'public'          => false,
			'show_ui'         => true,
			'show_in_rest'    => false,
			'menu_position'   => 25,
			'menu_icon'       => 'dashicons-email-alt',
			'supports'        => array( 'title', 'editor' ),
			'capability_type' => 'post',
			'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
			'map_meta_cap'    => true,
		)
	);
}
add_action( 'init', 'vrankly_register_leads' );

/**
 * Settings → General: lead webhook URL.
 */
function vrankly_register_lead_settings() {
	register_setting(
		'general',
		'vrankly_lead_webhook',
		array(
			'type'              => 'string',
			'sanitize_callback' => 'vrankly_sanitize_webhook',
			'default'           => '',
		)
	);
	add_settings_field(
		'vrankly_lead_webhook',
		__( 'Lead webhook URL', 'vrankly' ),
		'vrankly_render_webhook_field',
		'general'
	);
}
add_action( 'admin_init', 'vrankly_register_lead_settings' );

/**
 * Only https URLs are accepted.
 *
 * @param string $value Raw value.
 * @return string
 */
function vrankly_sanitize_webhook( $value ) {
	$url = esc_url_raw( trim( (string) $value ), array( 'https' ) );
	return $url ? $url : '';
}

/**
 * Settings field markup.
 */
function vrankly_render_webhook_field() {
	printf(
		'<input type="url" class="regular-text code" name="vrankly_lead_webhook" id="vrankly_lead_webhook" value="%s" placeholder="https://">' .
		'<p class="description">%s</p>',
		esc_attr( get_option( 'vrankly_lead_webhook', '' ) ),
		esc_html__( 'Optional. Each website lead is also sent here as JSON, for example to a GoHighLevel inbound webhook. Leave empty to only save and email leads.', 'vrankly' )
	);
}

/**
 * Goals offered in the form.
 *
 * @return array<string,string>
 */
function vrankly_lead_goals() {
	return apply_filters(
		'vrankly_lead_goals',
		array(
			'leads' => __( 'More leads', 'vrankly' ),
			'calls' => __( 'More booked calls', 'vrankly' ),
			'sales' => __( 'More online sales', 'vrankly' ),
			'other' => __( 'Something else', 'vrankly' ),
		)
	);
}

/**
 * Services offered in the full form.
 *
 * @return array<string,string>
 */
function vrankly_lead_services() {
	return apply_filters(
		'vrankly_lead_services',
		array(
			'seo'        => __( 'SEO, AEO & GEO', 'vrankly' ),
			'ads'        => __( 'Google & Meta Ads', 'vrankly' ),
			'web'        => __( 'Website, Shopify or AI automation', 'vrankly' ),
			'content'    => __( 'Content & copywriting', 'vrankly' ),
			'va'         => __( 'Virtual assistants', 'vrankly' ),
			'operations' => __( 'Calling, surveillance or data', 'vrankly' ),
			'unsure'     => __( 'Not sure yet', 'vrankly' ),
		)
	);
}

/**
 * Shortcode output.
 *
 * @param array $atts Attributes.
 * @return string
 */
function vrankly_lead_form_shortcode( $atts ) {
	static $instance = 0;
	++$instance;

	$atts    = shortcode_atts( array( 'variant' => 'full' ), $atts, 'vrankly_lead_form' );
	$compact = 'compact' === $atts['variant'];
	$id      = 'vr-lead-' . $instance;
	$ts      = time();
	$sig     = wp_hash( 'vrankly_lead|' . $ts );
	$status  = isset( $_GET['lead'] ) ? sanitize_key( wp_unslash( $_GET['lead'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended

	$notice = '';
	if ( 'sent' === $status ) {
		$notice = '<p class="vr-form-notice is-ok" role="status">' . esc_html__( 'Thanks. Your message is in, and we reply within one working day.', 'vrankly' ) . '</p>';
	} elseif ( 'invalid' === $status ) {
		$notice = '<p class="vr-form-notice is-error" role="alert">' . esc_html__( 'Please add your name, a valid email, and tick the consent box.', 'vrankly' ) . '</p>';
	} elseif ( 'error' === $status ) {
		$notice = '<p class="vr-form-notice is-error" role="alert">' . esc_html__( 'Something went wrong. Please try again, or email us directly.', 'vrankly' ) . '</p>';
	}

	$privacy = get_privacy_policy_url();
	$consent = $privacy
		/* translators: %s: privacy policy URL */
		? sprintf( __( 'I agree to be contacted about this enquiry. See our <a href="%s">privacy policy</a>.', 'vrankly' ), esc_url( $privacy ) )
		: __( 'I agree to be contacted about this enquiry.', 'vrankly' );

	ob_start();
	?>
	<form class="vr-form <?php echo $compact ? 'is-compact' : 'is-full'; ?>" id="<?php echo esc_attr( $id ); ?>" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<?php echo $notice; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- built from escaped strings above. ?>
		<input type="hidden" name="action" value="vrankly_lead">
		<input type="hidden" name="vr_ts" value="<?php echo esc_attr( (string) $ts ); ?>">
		<input type="hidden" name="vr_sig" value="<?php echo esc_attr( $sig ); ?>">
		<input type="hidden" name="vr_anchor" value="<?php echo esc_attr( $id ); ?>">
		<div class="vr-hp" aria-hidden="true">
			<label for="<?php echo esc_attr( $id ); ?>-company"><?php esc_html_e( 'Leave this empty', 'vrankly' ); ?></label>
			<input type="text" id="<?php echo esc_attr( $id ); ?>-company" name="vr_company" tabindex="-1" autocomplete="off">
		</div>
		<div class="vr-field">
			<label for="<?php echo esc_attr( $id ); ?>-name"><?php esc_html_e( 'Name', 'vrankly' ); ?></label>
			<input type="text" id="<?php echo esc_attr( $id ); ?>-name" name="vr_name" autocomplete="name" required maxlength="120">
		</div>
		<div class="vr-field">
			<label for="<?php echo esc_attr( $id ); ?>-email"><?php esc_html_e( 'Work email', 'vrankly' ); ?></label>
			<input type="email" id="<?php echo esc_attr( $id ); ?>-email" name="vr_email" autocomplete="email" required maxlength="190">
		</div>
		<div class="vr-field">
			<label for="<?php echo esc_attr( $id ); ?>-site"><?php esc_html_e( 'Website', 'vrankly' ); ?></label>
			<input type="text" id="<?php echo esc_attr( $id ); ?>-site" name="vr_site" autocomplete="url" inputmode="url" placeholder="yourbusiness.com" maxlength="200">
		</div>
		<div class="vr-field">
			<label for="<?php echo esc_attr( $id ); ?>-goal"><?php esc_html_e( 'What do you want more of?', 'vrankly' ); ?></label>
			<select id="<?php echo esc_attr( $id ); ?>-goal" name="vr_goal">
				<?php foreach ( vrankly_lead_goals() as $key => $label ) : ?>
					<option value="<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $label ); ?></option>
				<?php endforeach; ?>
			</select>
		</div>
		<?php if ( ! $compact ) : ?>
			<div class="vr-field">
				<label for="<?php echo esc_attr( $id ); ?>-service"><?php esc_html_e( 'Service', 'vrankly' ); ?></label>
				<select id="<?php echo esc_attr( $id ); ?>-service" name="vr_service">
					<?php foreach ( vrankly_lead_services() as $key => $label ) : ?>
						<option value="<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $label ); ?></option>
					<?php endforeach; ?>
				</select>
			</div>
			<div class="vr-field is-wide">
				<label for="<?php echo esc_attr( $id ); ?>-message"><?php esc_html_e( 'Anything we should know?', 'vrankly' ); ?></label>
				<textarea id="<?php echo esc_attr( $id ); ?>-message" name="vr_message" rows="4" maxlength="3000"></textarea>
			</div>
		<?php endif; ?>
		<label class="vr-consent is-wide">
			<input type="checkbox" name="vr_consent" value="1" required>
			<span><?php echo wp_kses( $consent, array( 'a' => array( 'href' => array() ) ) ); ?></span>
		</label>
		<button type="submit" class="vr-submit wp-element-button is-wide"><?php echo $compact ? esc_html__( 'Get my growth audit', 'vrankly' ) : esc_html__( 'Send message', 'vrankly' ); ?></button>
	</form>
	<?php
	return (string) ob_get_clean();
}
add_shortcode( 'vrankly_lead_form', 'vrankly_lead_form_shortcode' );

/**
 * Where to send the visitor back to.
 *
 * @param string $status sent|invalid|error.
 * @param string $anchor Form id.
 */
function vrankly_lead_redirect( $status, $anchor ) {
	$back = wp_get_referer();
	$back = $back ? $back : home_url( '/' );
	$back = remove_query_arg( 'lead', $back );
	$back = preg_replace( '/#.*$/', '', $back );
	$url  = add_query_arg( 'lead', $status, $back ) . '#' . sanitize_html_class( $anchor, 'vr-lead-1' );
	wp_safe_redirect( $url, 303 );
	exit;
}

/**
 * Handles a submitted lead.
 */
function vrankly_handle_lead() {
	// phpcs:disable WordPress.Security.NonceVerification.Missing -- public form; signed timestamp, honeypot and rate limit instead of a nonce so cached pages keep working.
	$post   = wp_unslash( $_POST );
	$anchor = isset( $post['vr_anchor'] ) ? sanitize_html_class( $post['vr_anchor'] ) : 'vr-lead-1';

	// Bots: honeypot filled, bad signature, or submitted too fast. Pretend success.
	$ts  = isset( $post['vr_ts'] ) ? absint( $post['vr_ts'] ) : 0;
	$sig = isset( $post['vr_sig'] ) ? (string) $post['vr_sig'] : '';
	if ( ! empty( $post['vr_company'] ) || ! hash_equals( wp_hash( 'vrankly_lead|' . $ts ), $sig ) || ( time() - $ts ) < VRANKLY_LEAD_MIN_SECONDS ) {
		vrankly_lead_redirect( 'sent', $anchor );
	}

	// Rate limit per visitor without storing the IP.
	$ip_raw = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$rl_key = 'vr_lead_' . substr( wp_hash( $ip_raw ), 0, 20 );
	$count  = (int) get_transient( $rl_key );
	if ( $count >= VRANKLY_LEAD_MAX_PER_10_MIN ) {
		vrankly_lead_redirect( 'error', $anchor );
	}
	set_transient( $rl_key, $count + 1, 10 * MINUTE_IN_SECONDS );

	$goals    = vrankly_lead_goals();
	$services = vrankly_lead_services();

	$lead = array(
		'name'    => isset( $post['vr_name'] ) ? sanitize_text_field( $post['vr_name'] ) : '',
		'email'   => isset( $post['vr_email'] ) ? sanitize_email( $post['vr_email'] ) : '',
		'website' => isset( $post['vr_site'] ) ? sanitize_text_field( $post['vr_site'] ) : '',
		'goal'    => isset( $post['vr_goal'], $goals[ $post['vr_goal'] ] ) ? $goals[ $post['vr_goal'] ] : '',
		'service' => isset( $post['vr_service'], $services[ $post['vr_service'] ] ) ? $services[ $post['vr_service'] ] : '',
		'message' => isset( $post['vr_message'] ) ? sanitize_textarea_field( $post['vr_message'] ) : '',
		'page'    => esc_url_raw( (string) wp_get_referer() ),
		'date'    => gmdate( 'c' ),
	);
	$consent = ! empty( $post['vr_consent'] );
	// phpcs:enable

	if ( '' === $lead['name'] || ! is_email( $lead['email'] ) || ! $consent ) {
		vrankly_lead_redirect( 'invalid', $anchor );
	}

	$lines = array(
		'Name: ' . $lead['name'],
		'Email: ' . $lead['email'],
		'Website: ' . $lead['website'],
		'Wants more: ' . $lead['goal'],
		'Service: ' . $lead['service'],
		'Page: ' . $lead['page'],
		'',
		$lead['message'],
	);
	$body = implode( "\n", $lines );

	$post_id = wp_insert_post(
		array(
			'post_type'    => 'vrankly_lead',
			'post_status'  => 'private',
			'post_title'   => $lead['name'] . ' (' . $lead['email'] . ')',
			'post_content' => $body,
		),
		true
	);
	if ( is_wp_error( $post_id ) ) {
		vrankly_lead_redirect( 'error', $anchor );
	}
	foreach ( $lead as $key => $value ) {
		update_post_meta( $post_id, '_vr_' . $key, $value );
	}

	$to      = apply_filters( 'vrankly_lead_recipient', get_option( 'admin_email' ) );
	$subject = sprintf( '[%s] New lead: %s', wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES ), $lead['name'] );
	$headers = array( 'Reply-To: ' . str_replace( array( "\r", "\n", '<', '>', ',' ), '', $lead['name'] ) . ' <' . $lead['email'] . '>' );
	$mailed  = wp_mail( $to, $subject, $body . "\n\n" . admin_url( 'post.php?post=' . $post_id . '&action=edit' ), $headers );
	update_post_meta( $post_id, '_vr_emailed', $mailed ? 'yes' : 'no' );

	$webhook = get_option( 'vrankly_lead_webhook', '' );
	if ( $webhook ) {
		wp_remote_post(
			$webhook,
			array(
				'timeout'  => 5,
				'blocking' => false,
				'headers'  => array( 'Content-Type' => 'application/json' ),
				'body'     => wp_json_encode( array_merge( $lead, array( 'source' => 'website' ) ) ),
			)
		);
	}

	do_action( 'vrankly_lead_received', $post_id, $lead );

	vrankly_lead_redirect( 'sent', $anchor );
}
add_action( 'admin_post_nopriv_vrankly_lead', 'vrankly_handle_lead' );
add_action( 'admin_post_vrankly_lead', 'vrankly_handle_lead' );

/**
 * Leads list columns.
 *
 * @param array $cols Columns.
 * @return array
 */
function vrankly_lead_columns( $cols ) {
	return array(
		'cb'         => $cols['cb'],
		'title'      => __( 'Lead', 'vrankly' ),
		'vr_goal'    => __( 'Wants more', 'vrankly' ),
		'vr_service' => __( 'Service', 'vrankly' ),
		'vr_emailed' => __( 'Emailed', 'vrankly' ),
		'date'       => $cols['date'],
	);
}
add_filter( 'manage_vrankly_lead_posts_columns', 'vrankly_lead_columns' );

/**
 * Leads list column values.
 *
 * @param string $col     Column.
 * @param int    $post_id Post id.
 */
function vrankly_lead_column_value( $col, $post_id ) {
	$map = array(
		'vr_goal'    => '_vr_goal',
		'vr_service' => '_vr_service',
		'vr_emailed' => '_vr_emailed',
	);
	if ( isset( $map[ $col ] ) ) {
		echo esc_html( (string) get_post_meta( $post_id, $map[ $col ], true ) );
	}
}
add_action( 'manage_vrankly_lead_posts_custom_column', 'vrankly_lead_column_value', 10, 2 );

/**
 * Keep form-status URLs (?lead=...) out of search results.
 *
 * @param array $robots Robots directives.
 * @return array
 */
function vrankly_lead_noindex_status( $robots ) {
	if ( isset( $_GET['lead'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		$robots['noindex'] = true;
	}
	return $robots;
}
add_filter( 'wp_robots', 'vrankly_lead_noindex_status' );

/**
 * Run the lead form shortcode wherever its block appears. Block templates such as
 * front-page.html never pass through the_content, so core leaves shortcodes there as text.
 *
 * @param string $content Rendered block.
 * @param array  $block   Parsed block.
 * @return string
 */
function vrankly_render_lead_form_block( $content, $block ) {
	$raw = isset( $block['innerHTML'] ) ? trim( $block['innerHTML'] ) : '';
	if ( 0 !== strpos( $raw, '[vrankly_lead_form' ) ) {
		return $content;
	}
	return do_shortcode( $raw );
}
add_filter( 'render_block_core/shortcode', 'vrankly_render_lead_form_block', 10, 2 );
