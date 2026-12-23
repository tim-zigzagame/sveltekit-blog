<script>
  let { data } = $props()
</script>

<svelte:head><title>Field notes</title></svelte:head>
<h1>Latest stories</h1>
<div class="posts">
  {#each data.posts as post (post.slug)}
    <article>
      {#if post.cover}<img src={post.cover} alt="" />{/if}
      <h2><a href={'/posts/' + encodeURIComponent(post.slug) + '/'}>{post.title}</a></h2>
      <p>{post.description}</p>
    </article>
  {/each}
</div>
