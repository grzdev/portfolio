<script lang="ts">
  import "../app.css";
  import { page } from "$app/stores";
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Navbar from "../modules/Navbar.svelte";
  import CvModal from "../components/CvModal.svelte";

  let menuOpen = false;
</script>

<div class="min-h-[100dvh] flex flex-col">
  <Navbar bind:menuOpen />
  {#key $page.url.pathname}
    <main
      class="flex-1 flex flex-col"
      in:fly={{ y: 8, duration: 280, easing: cubicOut }}
    >
      <slot />
    </main>
  {/key}
</div>

<CvModal />
