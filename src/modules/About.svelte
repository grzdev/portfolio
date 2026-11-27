<script lang="ts">
  import Avatar from "../images/3dPortraitt2.png";
  import { crossfade, fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "@iconify/svelte";
  import { openCvModal, CV_URL, CV_FILENAME } from "$lib/stores/cvModal";

  type AboutTab = "bio" | "stack";
  let activeTab: AboutTab = "bio";

  const [sendAbout, receiveAbout] = crossfade({
    duration: 260,
    easing: cubicOut,
  });

  const stackItems = [
    { icon: "skill-icons:typescript", name: "typescript" },
    { icon: "skill-icons:javascript", name: "javascript" },
    { icon: "devicon:react", name: "react" },
    { icon: "logos:nextjs-icon", name: "next.js" },
    { icon: "devicon:svelte", name: "svelte" },
    { icon: "devicon:tailwindcss", name: "tailwind" },
    { icon: "logos:threejs", name: "three.js" },
    { icon: "devicon:nodejs", name: "node.js" },
    { icon: "devicon:python", name: "python" },
    { icon: "logos:vitejs", name: "vite" },
    { icon: "devicon:git", name: "git" },
    { icon: "logos:blender", name: "blender" },
  ];
</script>

<section
  class="flex-1 flex items-center justify-center px-5 sm:px-8 lg:px-14 py-6 md:py-0"
>
  <div
    class="max-w-[72rem] w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14"
  >
    <!-- Left Identity & CV Column -->
    <div
      class="flex flex-col items-center text-center shrink-0"
      in:fly={{ y: 12, duration: 360, easing: cubicOut }}
    >
      <div class="relative group">
        <div
          class="absolute -inset-2 rounded-full bg-[#39a7fe]/15 blur-xl group-hover:bg-[#39a7fe]/25 transition duration-500 pointer-events-none"
        />
        <img
          src={Avatar}
          alt="Dami Oyeniyi"
          class="relative w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 rounded-full object-cover ring-2 ring-[#76c3ff]/35 group-hover:scale-[1.02] transition-transform duration-500 ease-out"
        />
      </div>

      <h1 class="font-mono text-3xl sm:text-4xl font-bold text-white mt-4 leading-tight">
        Dami Oyeniyi
      </h1>
      <p class="font-mono text-xs sm:text-sm text-[#76c3ff] mt-1">
        software engineer · lagos, nigeria
      </p>

      <div class="mt-5 flex flex-col items-center gap-2.5">
        <button type="button" on:click={openCvModal} class="btn-3d">
          <span>
            view cv
            <Icon icon="lucide:arrow-right" class="text-base" />
          </span>
        </button>

        <a
          href={CV_URL}
          download={CV_FILENAME}
          class="inline-flex items-center gap-1.5 font-mono text-xs text-gray-400 hover:text-[#76c3ff] transition"
        >
          <Icon icon="lucide:download" class="text-xs" />
          <span>download pdf</span>
        </a>
      </div>
    </div>

    <!-- Right Tabbed Panel (2 Focused Tabs: About Me | Stack) -->
    <div
      in:fly={{ y: 14, duration: 380, delay: 70, easing: cubicOut }}
      class="w-full max-w-[38rem] bg-[#0a101f]/90 border border-[#76c3ff]/25 rounded-tl-2xl rounded-br-2xl shadow-2xl shadow-black/50 overflow-hidden"
    >
      <!-- Panel Tabs with Sliding Indicator -->
      <div
        class="flex border-b border-white/10 bg-[#070b14] px-4 py-2.5 gap-2"
        role="tablist"
        aria-label="About Dami sections"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "bio"}
          on:click={() => (activeTab = "bio")}
          class="relative px-4 py-1.5 rounded-lg font-mono text-xs sm:text-sm font-semibold transition-colors duration-200 {activeTab === 'bio'
            ? 'text-slate-950'
            : 'text-gray-400 hover:text-gray-100'}"
        >
          {#if activeTab === "bio"}
            <span
              in:receiveAbout={{ key: "about-tab-pill" }}
              out:sendAbout={{ key: "about-tab-pill" }}
              class="absolute inset-0 rounded-lg bg-[#39a7fe]"
            />
          {/if}
          <span class="relative z-10">about me</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "stack"}
          on:click={() => (activeTab = "stack")}
          class="relative px-4 py-1.5 rounded-lg font-mono text-xs sm:text-sm font-semibold transition-colors duration-200 {activeTab === 'stack'
            ? 'text-slate-950'
            : 'text-gray-400 hover:text-gray-100'}"
        >
          {#if activeTab === "stack"}
            <span
              in:receiveAbout={{ key: "about-tab-pill" }}
              out:sendAbout={{ key: "about-tab-pill" }}
              class="absolute inset-0 rounded-lg bg-[#39a7fe]"
            />
          {/if}
          <span class="relative z-10">stack</span>
        </button>
      </div>

      <!-- Tab Content Area -->
      <div class="p-6 sm:p-7 min-h-[20.5rem] flex flex-col justify-center">
        {#if activeTab === "bio"}
          <div class="space-y-3.5 font-mono" in:fade={{ duration: 180 }}>
            <h2 class="text-base sm:text-lg font-bold text-white leading-snug">
              I build reliable web products, interactive 3D tools, and clean fixes.
            </h2>

            <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">
              I'm a software engineer working across TypeScript, React, Next.js, Svelte, and Python—focused on responsive UI craft, performance, and code that holds up in production.
            </p>

            <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">
              I pair modern AI-assisted workflows with strict testing and code review discipline: ramping up fast on unfamiliar codebases without sacrificing engineering standards.
            </p>

            <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">
              My work spans clinical 3D simulations, cross-border health insurance platforms, healthcare EMR tools, and <a href="/projects?tab=production" class="text-[#76c3ff] hover:text-white underline underline-offset-4 font-semibold transition-colors">verified upstream open-source work</a>.
            </p>
          </div>

        {:else}
          <div in:fade={{ duration: 180 }}>
            <div class="grid grid-cols-3 sm:grid-cols-4 gap-3.5 sm:gap-4">
              {#each stackItems as item, i}
                <div
                  in:fly={{ y: 8, duration: 240, delay: i * 22, easing: cubicOut }}
                  class="flex flex-col items-center justify-center gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-[#76c3ff]/40 hover:-translate-y-0.5 hover:bg-white/[0.06] transition-all duration-200"
                >
                  <Icon icon={item.icon} class="text-3xl" />
                  <span class="font-mono text-[11px] sm:text-xs text-gray-300 font-medium">
                    {item.name}
                  </span>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>
</section>
