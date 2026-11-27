<script lang="ts">
  import Icon from "@iconify/svelte";
  import { onDestroy, onMount } from "svelte";
  import { crossfade, fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { page } from "$app/stores";
  import avatar from "../images/Avatar3.png";
  import { openCvModal } from "$lib/stores/cvModal";

  export let menuOpen = false;
  let isMobileView = false;

  const [send, receive] = crossfade({
    duration: 280,
    easing: cubicOut,
  });

  $: currentPath =
    $page.url.pathname.endsWith("/") && $page.url.pathname.length > 1
      ? $page.url.pathname.slice(0, -1)
      : $page.url.pathname;

  $: if ($page.url.pathname) {
    menuOpen = false;
  }

  function checkViewport() {
    isMobileView = window.innerWidth < 768;
    if (!isMobileView && menuOpen) menuOpen = false;
  }

  onMount(() => {
    checkViewport();
    window.addEventListener("resize", checkViewport);
  });

  onDestroy(() => {
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", checkViewport);
    }
  });

  function toggleMenu() {
    menuOpen = !menuOpen;
  }

  function handleWindowKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && menuOpen) {
      menuOpen = false;
    }
  }

  const navLinks = [
    { href: "/projects", label: "projects" },
    { href: "/about", label: "about" },
    { href: "/contact", label: "contact" },
  ];
</script>

<svelte:window on:keydown={handleWindowKeydown} />

<nav class="sticky top-0 z-40 h-20 w-full bg-[#04070d]/80 backdrop-blur-md border-b border-white/5">
  <div class="max-w-[82rem] h-full mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between">
    <!-- Brand Avatar -->
    <a
      href="/"
      class="flex items-center gap-3 group shrink-0"
      aria-label="Home"
    >
      <img
        src={avatar}
        alt="Dami Oyeniyi"
        class="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-transparent group-hover:ring-[#76c3ff]/60 group-hover:scale-105 active:scale-95 transition duration-300 ease-out"
      />
    </a>

    <!-- Desktop Nav Links with Sliding Active Bar -->
    <div class="hidden md:flex items-center gap-2 lg:gap-4">
      {#each navLinks as link}
        <a
          href={link.href}
          class="relative font-mono text-lg lg:text-xl font-semibold px-3.5 py-2 transition-colors duration-200 {currentPath === link.href
            ? 'text-white'
            : 'text-gray-400 hover:text-gray-100'}"
        >
          {link.label}
          {#if currentPath === link.href}
            <span
              in:receive={{ key: "nav-indicator" }}
              out:send={{ key: "nav-indicator" }}
              class="absolute left-3 right-3 bottom-0.5 h-[3px] rounded-full bg-[#39a7fe] shadow-[0_0_10px_rgba(57,167,254,0.65)]"
            />
          {/if}
        </a>
      {/each}
    </div>

    <!-- Desktop Reach Me Hover-Reveal Control -->
    <div class="hidden md:flex items-center">
      <div class="reach-pill" role="group" aria-label="Quick contact and CV">
        <span class="reach-label font-mono font-bold text-base text-gray-100">
          reach me
        </span>
        <ul class="reach-icons">
          <li>
            <button
              type="button"
              on:click={openCvModal}
              title="View / Download CV"
              aria-label="View or download CV"
              class="reach-icon-btn text-xl"
            >
              <Icon icon="pepicons-pop:cv" />
            </button>
          </li>
          <li>
            <a
              href="mailto:damilolaoyeniyi13@gmail.com"
              title="Email Dami"
              aria-label="Email Dami"
              class="reach-icon-btn text-xl"
            >
              <Icon icon="bxl:gmail" />
            </a>
          </li>
          <li>
            <a
              href="https://github.com/grzdev"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub profile"
              class="reach-icon-btn text-xl"
            >
              <Icon icon="mdi:github" />
            </a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Mobile Menu Toggle -->
    <button
      type="button"
      on:click={toggleMenu}
      aria-label={menuOpen ? "Close menu" : "Open menu"}
      aria-expanded={menuOpen}
      class="md:hidden p-2 rounded-lg text-white hover:bg-white/10 active:scale-95 transition"
    >
      {#if !menuOpen}
        <Icon icon="line-md:close-to-menu-alt-transition" class="text-3xl" />
      {:else}
        <Icon icon="line-md:menu-to-close-alt-transition" class="text-3xl" />
      {/if}
    </button>
  </div>
</nav>

<!-- Mobile Drawer -->
{#if isMobileView && menuOpen}
  <div
    class="fixed inset-0 top-20 z-40 bg-[#04070d]/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-between py-12 px-6"
    in:fade={{ duration: 180 }}
    out:fade={{ duration: 140 }}
  >
    <div
      class="flex flex-col items-center gap-6"
      in:fly={{ y: 14, duration: 260, easing: cubicOut }}
    >
      <a
        href="/"
        on:click={() => (menuOpen = false)}
        class="font-mono text-2xl font-semibold px-4 py-1.5 {currentPath === '/'
          ? 'text-[#76c3ff] border-b-2 border-[#39a7fe]'
          : 'text-gray-300 hover:text-white'}"
      >
        home
      </a>
      {#each navLinks as link}
        <a
          href={link.href}
          on:click={() => (menuOpen = false)}
          class="font-mono text-2xl font-semibold px-4 py-1.5 {currentPath === link.href
            ? 'text-[#76c3ff] border-b-2 border-[#39a7fe]'
            : 'text-gray-300 hover:text-white'}"
        >
          {link.label}
        </a>
      {/each}

      <button
        type="button"
        on:click={() => {
          menuOpen = false;
          openCvModal();
        }}
        class="mt-4 btn-3d"
      >
        <span>
          <Icon icon="mdi:file-document-outline" class="text-lg" />
          view cv
        </span>
      </button>
    </div>

    <p class="font-mono text-sm text-gray-500">dami oyeniyi · lagos, nigeria</p>
  </div>
{/if}

<style>
  .reach-pill {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 9rem;
    height: 2.75rem;
    padding: 0 1.4rem;
    border: 1.5px solid rgba(118, 195, 255, 0.8);
    border-radius: 0.85rem 0 0.85rem 0;
    background: rgba(12, 24, 44, 0.45);
    overflow: hidden;
    cursor: pointer;
    transition: border-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.28s cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .reach-pill:hover,
  .reach-pill:focus-within {
    border-color: #39a7fe;
    background: rgba(12, 32, 56, 0.88);
    box-shadow: 0 0 22px rgba(57, 167, 254, 0.22);
  }

  .reach-label {
    transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
  }

  .reach-pill:hover .reach-label,
  .reach-pill:focus-within .reach-label {
    transform: translateY(-40px);
    opacity: 0;
  }

  .reach-icons {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    margin: 0;
    padding: 0 0.5rem;
    list-style: none;
  }

  .reach-icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    transform: translateY(40px);
    opacity: 0;
    transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.22s ease,
      color 0.2s ease;
  }

  .reach-icon-btn:hover {
    color: #76c3ff;
    transform: translateY(-2px) scale(1.12);
  }

  .reach-pill:hover .reach-icon-btn,
  .reach-pill:focus-within .reach-icon-btn {
    transform: translateY(0);
    opacity: 1;
  }

  .reach-pill:hover .reach-icons li:nth-child(1) .reach-icon-btn,
  .reach-pill:focus-within .reach-icons li:nth-child(1) .reach-icon-btn {
    transition-delay: 0.04s;
  }

  .reach-pill:hover .reach-icons li:nth-child(2) .reach-icon-btn,
  .reach-pill:focus-within .reach-icons li:nth-child(2) .reach-icon-btn {
    transition-delay: 0.09s;
  }

  .reach-pill:hover .reach-icons li:nth-child(3) .reach-icon-btn,
  .reach-pill:focus-within .reach-icons li:nth-child(3) .reach-icon-btn {
    transition-delay: 0.14s;
  }
</style>
