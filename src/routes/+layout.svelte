<script>
  import '../blog.css'
  let { children } = $props()
</script>

<header><a href="/">Field notes</a></header>
<main>{@render children()}</main>
