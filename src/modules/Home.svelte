<script lang="ts">
  import { onMount } from "svelte";
  import Avatar from "../images/3dPortraitt.png";
  import Icon from "@iconify/svelte";
  import { openCvModal } from "$lib/stores/cvModal";

  let mounted = false;

  // Subtle Apple-style cursor parallax on hero stage
  let pointerX = 0;
  let pointerY = 0;

  onMount(() => {
    requestAnimationFrame(() => {
      mounted = true;
    });
  });

  function handlePointerMove(event: MouseEvent) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX = Math.max(-0.5, Math.min(0.5, nx));
    pointerY = Math.max(-0.5, Math.min(0.5, ny));
  }

  function handlePointerLeave() {
    pointerX = 0;
    pointerY = 0;
  }

  const orbitingIcons = [
    { icon: "bxl:typescript", label: "TypeScript", pos: "top-[5%] left-[6%]", delay: "0s", depth: 14 },
    { icon: "ri:javascript-fill", label: "JavaScript", pos: "top-[7%] right-[6%]", delay: "0.45s", depth: 18 },
    { icon: "nonicons:svelte-16", label: "Svelte", pos: "top-[44%] left-[0%]", delay: "0.9s", depth: 12 },
    { icon: "cib:blender", label: "Blender 3D", pos: "top-[44%] right-[0%]", delay: "1.35s", depth: 16 },
    { icon: "teenyicons:tailwind-solid", label: "Tailwind CSS", pos: "bottom-[7%] left-[7%]", delay: "1.8s", depth: 15 },
    { icon: "mdi:react", label: "React", pos: "bottom-[7%] right-[7%]", delay: "2.25s", depth: 13 },
  ];
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<section
  class="flex-1 flex items-center justify-center px-5 sm:px-10 lg:px-14 py-6 md:py-0 md:overflow-hidden"
  on:mousemove={handlePointerMove}
  on:mouseleave={handlePointerLeave}
>
  <div
    class="max-w-[68rem] w-full flex flex-col-reverse md:flex-row items-center justify-center md:justify-between gap-7 md:gap-12"
  >
    <!-- Left Hero Block -->
    <div
      class="flex flex-col items-center md:items-start text-center md:text-left max-w-[33rem]"
    >
      <a
        href="/projects?tab=production"
        class="reveal mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#76c3ff]/25 bg-[#76c3ff]/10 hover:bg-[#76c3ff]/15 hover:border-[#76c3ff]/55 font-mono text-xs sm:text-sm text-[#a8dbff] transition-all duration-300 hover:translate-x-0.5"
        class:revealed={mounted}
        style="transition-delay: 20ms;"
      >
        <span class="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>108 merged open-source PRs</span>
        <Icon icon="lucide:arrow-right" class="text-xs" />
      </a>

      <h1
        class="reveal font-mono font-bold text-gray-300 text-2xl sm:text-4xl lg:text-[2.45rem] leading-tight tracking-tight"
        class:revealed={mounted}
        style="transition-delay: 80ms;"
      >
        hello, i'm dami
      </h1>

      <h2
        class="reveal font-mono font-bold text-gray-100 text-2xl sm:text-4xl lg:text-[2.95rem] leading-tight tracking-tight mt-1"
        class:revealed={mounted}
        style="transition-delay: 140ms;"
      >
        a <span class="text-[#76c3ff] hover:text-[#39a7fe] transition-colors duration-300">software engineer</span>
      </h2>

      <p
        class="reveal font-mono text-gray-400 text-sm sm:text-base lg:text-[1.05rem] mt-3.5 max-w-md leading-relaxed"
        class:revealed={mounted}
        style="transition-delay: 200ms;"
      >
        web products, interactive 3d &amp; open source — built to hold up in production.
      </p>

      <div
        class="reveal flex flex-wrap items-center justify-center md:justify-start gap-3.5 sm:gap-4 mt-7"
        class:revealed={mounted}
        style="transition-delay: 260ms;"
      >
        <a href="/projects" class="btn-3d">
          <span>
            view work
            <Icon icon="lucide:arrow-right" class="text-base" />
          </span>
        </a>

        <button
          type="button"
          on:click={openCvModal}
          class="inline-flex items-center gap-2 px-5 py-[0.62rem] rounded-tl-xl rounded-br-xl border border-white/20 bg-white/[0.04] hover:bg-white/[0.09] hover:border-[#76c3ff]/60 active:scale-[0.98] text-gray-100 font-mono text-sm sm:text-[0.95rem] font-semibold transition-all duration-200"
        >
          <Icon icon="mdi:file-document-outline" class="text-[#76c3ff] text-lg" />
          <span>view cv</span>
        </button>
      </div>
    </div>

    <!-- Right Avatar & Orbiting Tech Icons (Proportional on Mobile, Laptop & Desktop) -->
    <div
      class="reveal-scale relative w-[16.5rem] sm:w-[20.5rem] md:w-[clamp(22rem,64dvh,28.5rem)] aspect-square flex items-center justify-center shrink-0"
      class:revealed={mounted}
      style="transition-delay: 110ms;"
    >
      <!-- Subtle Cyan Ambient Halo -->
      <div
        class="ambient-glow absolute inset-6 rounded-full bg-[#39a7fe]/18 blur-3xl pointer-events-none"
        style="transform: translate3d({pointerX * -14}px, {pointerY * -14}px, 0);"
      />

      <!-- 3D Portrait (mouse-reactive depth parallax, optically aligned with headline) -->
      <div
        class="avatar-float relative z-10 w-[82%] h-[82%] flex items-center justify-center -translate-y-2"
        style="transform: translate3d({pointerX * 10}px, {pointerY * 10 - 8}px, 0);"
      >
        <img
          src={Avatar}
          alt="Dami Oyeniyi 3D avatar"
          class="w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_22px_40px_rgba(57,167,254,0.22)]"
        />
      </div>

      <!-- Orbiting Icons with subtle parallax depth -->
      {#each orbitingIcons as item}
        <div
          class="orbit-wrap absolute {item.pos} z-20"
          style="transform: translate3d({pointerX * item.depth}px, {pointerY * item.depth}px, 0);"
        >
          <div
            class="orbit-badge p-2 sm:p-2.5 rounded-xl bg-[#0b1324]/85 border border-[#76c3ff]/25 hover:border-[#76c3ff]/70 hover:scale-110 shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300"
            style="animation-delay: {item.delay};"
            title={item.label}
          >
            <Icon
              icon={item.icon}
              class="text-lg sm:text-2xl md:text-[1.7rem] text-[#76c3ff]"
            />
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .reveal {
    opacity: 0;
    transform: translateY(14px);
    filter: blur(4px);
    transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
      transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
      filter 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .reveal.revealed {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }

  .reveal-scale {
    opacity: 0;
    transform: scale(0.94) translateY(10px);
    transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
      transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .reveal-scale.revealed {
    opacity: 1;
    transform: scale(1) translateY(0);
  }

  .ambient-glow {
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .avatar-float {
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .orbit-wrap {
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .orbit-badge {
    animation: float-soft 4.2s ease-in-out infinite;
  }

  @keyframes float-soft {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-7px);
    }
  }
</style>
