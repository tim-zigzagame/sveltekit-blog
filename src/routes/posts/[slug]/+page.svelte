<script>
  let { data } = $props()
  const post = $derived(data.post)
</script>

<svelte:head><title>{post.title}</title></svelte:head>
<article>
  <h1>{post.title}</h1>
  <p>{post.date}{#if post.author} · {post.author}{/if}</p>
  {#if post.cover}<img src={post.cover} alt="" />{/if}
  {@html post.html}
</article>
