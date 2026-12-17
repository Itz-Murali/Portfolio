<script module lang="ts">
export const portal = (node: HTMLElement) => {
  document.body.appendChild(node);
  return { destroy: () => node.remove() };
};
</script>
