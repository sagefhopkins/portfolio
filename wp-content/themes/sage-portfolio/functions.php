<?php
/**
 * Sage Portfolio theme functions.
 */
if (!defined('ABSPATH')) { exit; }

// Theme setup
add_action('after_setup_theme', function () {
    load_theme_textdomain('sage-portfolio', get_template_directory() . '/languages');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('responsive-embeds');
    add_theme_support('wp-block-styles');
    add_theme_support('editor-styles');
    add_editor_style('assets/css/editor.css');
});

// Enqueue Google Fonts + custom assets
add_action('wp_enqueue_scripts', function () {
    // Theme stylesheet
    wp_enqueue_style('sage-portfolio-style', get_stylesheet_uri(), [], '1.0.0');

    // Google Fonts — Orbitron + IBM Plex Mono + Share Tech Mono
    wp_enqueue_style(
        'sage-google-fonts',
        'https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Orbitron:wght@400;700;900&family=IBM+Plex+Mono:wght@300;400;500;700&display=swap',
        [],
        null
    );

    // Animations script (all pages)
    wp_enqueue_script(
        'sage-animations',
        get_template_directory_uri() . '/assets/js/animations.js',
        [],
        '1.0.0',
        true
    );

    // Formulas background (all pages)
    wp_enqueue_script(
        'sage-formulas',
        get_template_directory_uri() . '/assets/js/formulas.js',
        [],
        '1.0.0',
        true
    );

    // Three.js CDN + hologram (front page only)
    if (is_front_page()) {
        wp_enqueue_script(
            'three-js',
            'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
            [],
            null,
            true
        );

        wp_enqueue_script(
            'sage-hologram',
            get_template_directory_uri() . '/assets/js/hologram.js',
            ['three-js'],
            '1.0.0',
            true
        );
    }
});

// Register pattern category
add_action('init', function () {
    register_block_pattern_category('sage-portfolio', [
        'label' => __('Sage Portfolio', 'sage-portfolio'),
    ]);
});

// Exclude "Projects" category from the main blog listing
add_action('pre_get_posts', function ($query) {
    if (!is_admin() && $query->is_main_query() && ($query->is_home() || $query->is_archive())) {
        $projects_cat = get_cat_ID('Projects');
        if ($projects_cat) {
            $query->set('category__not_in', [$projects_cat]);
        }
    }
});
