<?php
/**
 * Title: Experiments / Projects
 * Slug: sage/experiments
 * Categories: sage-portfolio
 */
?>
<!-- wp:group {"tagName":"section","className":"sage-section experiments","metadata":{"name":"Experiments"},"style":{"spacing":{"padding":{"top":"120px","bottom":"120px","left":"8vw","right":"8vw"}}},"layout":{"type":"default"}} -->
<section id="experiments" class="wp-block-group sage-section experiments" style="padding-top:120px;padding-right:8vw;padding-bottom:120px;padding-left:8vw">

  <!-- wp:group {"className":"section-header reveal","style":{"spacing":{"margin":{"bottom":"80px"}}},"layout":{"type":"default"}} -->
  <div class="wp-block-group section-header reveal" style="margin-bottom:80px">
    <!-- wp:paragraph {"className":"section-label","style":{"typography":{"fontSize":"11px","letterSpacing":"6px","textTransform":"uppercase"}},"textColor":"amber","fontFamily":"share-tech-mono"} -->
    <p class="section-label has-amber-color has-text-color has-share-tech-mono-font-family" style="font-size:11px;letter-spacing:6px;text-transform:uppercase">Section 02, Projects</p>
    <!-- /wp:paragraph -->
    <!-- wp:heading {"className":"section-title","style":{"typography":{"fontSize":"clamp(2rem, 4vw, 3.5rem)","letterSpacing":"-1px"}},"fontFamily":"orbitron"} -->
    <h2 class="wp-block-heading section-title has-orbitron-font-family" style="font-size:clamp(2rem, 4vw, 3.5rem);letter-spacing:-1px">Projects</h2>
    <!-- /wp:heading -->
  </div>
  <!-- /wp:group -->

  <!-- wp:query {"queryId":2,"query":{"perPage":6,"pages":0,"offset":0,"postType":"post","order":"asc","orderBy":"date","taxQuery":{"category":[3]},"inherit":false},"layout":{"type":"default"}} -->
  <div class="wp-block-query">
    <!-- wp:post-template {"className":"experiment-cards","layout":{"type":"grid","columnCount":3}} -->
      <!-- wp:group {"className":"exp-card","style":{"spacing":{"padding":{"top":"40px","bottom":"40px","left":"40px","right":"40px"}}},"layout":{"type":"default"}} -->
      <div class="wp-block-group exp-card" style="padding-top:40px;padding-right:40px;padding-bottom:40px;padding-left:40px">
        <!-- wp:post-date {"style":{"typography":{"fontSize":"11px","letterSpacing":"3px","textTransform":"uppercase"}},"textColor":"amber","fontFamily":"share-tech-mono"} /-->
        <!-- wp:post-title {"level":3,"isLink":true,"className":"exp-name","style":{"typography":{"fontSize":"20px","fontWeight":"700","letterSpacing":"1px"},"spacing":{"margin":{"bottom":"16px"}}},"fontFamily":"orbitron"} /-->
        <!-- wp:post-excerpt {"moreText":"","excerptLength":55,"className":"exp-desc","style":{"typography":{"fontSize":"13px","lineHeight":"1.9"}},"textColor":"text-body"} /-->
        <!-- wp:post-terms {"term":"post_tag","className":"exp-tech","style":{"typography":{"fontSize":"10px","letterSpacing":"2px","textTransform":"uppercase"}}} /-->
      </div>
      <!-- /wp:group -->
    <!-- /wp:post-template -->

    <!-- wp:query-no-results -->
      <!-- wp:paragraph {"style":{"typography":{"fontSize":"14px"}},"textColor":"text-dim","fontFamily":"share-tech-mono"} -->
      <p class="has-text-dim-color has-text-color has-share-tech-mono-font-family" style="font-size:14px">> NO PROJECTS FOUND IN DATABASE.</p>
      <!-- /wp:paragraph -->
    <!-- /wp:query-no-results -->
  </div>
  <!-- /wp:query -->

</section>
<!-- /wp:group -->
