<script lang="ts">
  import Icon from "@iconify/svelte";
  import { crossfade, fade, fly, scale } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { page } from "$app/stores";
  import {
    selectedProjects,
    productionWork,
    openSourceRepos,
    hackathonWins,
    renders3D,
    type SelectedProject,
    type Render3D,
  } from "$lib/data/portfolioData";

  type TabId = "projects" | "production" | "hackathons" | "renders";

  const [sendTab, receiveTab] = crossfade({
    duration: 280,
    easing: cubicOut,
  });

  const tabs: { id: TabId; label: string; count: string; mobileCount?: string }[] = [
    { id: "projects", label: "selected projects", count: `${selectedProjects.length}` },
    { id: "production", label: "production & oss", count: "108 PRs", mobileCount: "108" },
    { id: "hackathons", label: "hackathons", count: `${hackathonWins.length}` },
    { id: "renders", label: "3d renders", count: `${renders3D.length}` },
  ];

  let activeTab: TabId = "projects";
  let activeProject: SelectedProject | null = null;
  let activeRender: Render3D | null = null;

  $: {
    const param = $page.url.searchParams.get("tab");
    if (
      param === "projects" ||
      param === "production" ||
      param === "hackathons" ||
      param === "renders"
    ) {
      activeTab = param;
    }
  }

  function selectTab(id: TabId) {
    activeTab = id;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      activeProject = null;
      activeRender = null;
    }
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<section class="max-w-[82rem] w-full mx-auto px-5 sm:px-8 lg:px-14 pt-6 pb-14">
  <!-- Header & Apple-Style Sliding Segmented Tabs -->
  <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
    <div class="shrink-0">
      <p class="font-mono text-xs uppercase tracking-widest text-[#76c3ff] mb-1.5">
        work &amp; proof
      </p>
      <h1 class="font-mono text-2xl sm:text-3xl font-bold text-white lg:whitespace-nowrap">
        {#if activeTab === "projects"}
          selected projects
        {:else if activeTab === "production"}
          production &amp; open source
        {:else if activeTab === "hackathons"}
          hackathon wins
        {:else}
          3d renders
        {/if}
      </h1>
    </div>

    <!-- Category Tabs -->
    <div
      class="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap shrink-0 gap-1.5 sm:gap-1 p-1.5 rounded-xl bg-white/[0.04] border border-white/10"
      role="tablist"
      aria-label="Portfolio work categories"
    >
      {#each tabs as tab}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          on:click={() => selectTab(tab.id)}
          class="relative inline-flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 rounded-lg font-mono text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 {activeTab === tab.id
            ? 'text-slate-950'
            : 'text-gray-300 hover:text-white'}"
        >
          {#if activeTab === tab.id}
            <span
              in:receiveTab={{ key: "projects-tab-pill" }}
              out:sendTab={{ key: "projects-tab-pill" }}
              class="absolute inset-0 rounded-lg bg-[#39a7fe] shadow-sm shadow-[#39a7fe]/40"
            />
          {/if}
          <span class="relative z-10">{tab.label}</span>
          <span
            class="relative z-10 text-[10px] sm:text-[11px] px-1.5 py-0.5 rounded transition-colors {activeTab === tab.id
              ? 'bg-slate-950/15 text-slate-950'
              : 'bg-white/10 text-gray-300'}"
          >
            {#if tab.mobileCount}
              <span class="sm:hidden">{tab.mobileCount}</span>
              <span class="hidden sm:inline">{tab.count}</span>
            {:else}
              {tab.count}
            {/if}
          </span>
        </button>
      {/each}
    </div>
  </div>

  <!-- Tab Panels Wrapper (Smooth Cross-Fade In & Out Between Tabs) -->
  <div class="grid">
  <!-- TAB 1: SELECTED PROJECTS -->
  {#if activeTab === "projects"}
    <div
      class="col-start-1 row-start-1 grid grid-cols-1 md:grid-cols-3 gap-6"
      in:fade={{ duration: 240, delay: 90, easing: cubicOut }}
      out:fade={{ duration: 150, easing: cubicOut }}
    >
      {#each selectedProjects as project, i (project.id)}
        <article
          in:fly={{ y: 14, duration: 340, delay: i * 65, easing: cubicOut }}
          class="group flex flex-col bg-[#0a101f]/90 border border-white/10 hover:border-[#76c3ff]/45 rounded-tl-2xl rounded-br-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
        >
          <!-- Preview Screenshot -->
          <button
            type="button"
            on:click={() => (activeProject = project)}
            class="relative aspect-[16/10] w-full overflow-hidden bg-[#070b14] text-left cursor-pointer"
            aria-label="Inspect {project.name} details"
          >
            <img
              src={project.image}
              alt="{project.name} preview"
              loading="lazy"
              class="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            />
            <span
              class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm border border-white/15 font-mono text-[11px] font-semibold text-[#76c3ff]"
            >
              {project.category}
            </span>
          </button>

          <!-- Card Body -->
          <div class="flex-1 flex flex-col p-5">
            <div class="flex items-start justify-between gap-2">
              <h2 class="font-mono text-xl font-bold text-white">
                {project.name}
              </h2>
              <button
                type="button"
                on:click={() => (activeProject = project)}
                class="font-mono text-xs text-[#76c3ff] hover:text-white underline underline-offset-4 shrink-0 mt-1 transition-colors"
              >
                details
              </button>
            </div>

            <p class="font-mono text-xs sm:text-sm text-gray-300 mt-2 leading-relaxed line-clamp-3">
              {project.tagline}
            </p>

            <!-- Tech Pills -->
            <div class="flex flex-wrap gap-1.5 mt-4">
              {#each project.stack as tech}
                <span
                  class="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 font-mono text-[11px] text-gray-300"
                >
                  {tech}
                </span>
              {/each}
            </div>

            <!-- Direct Action Links -->
            <div class="mt-auto pt-5 flex items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#39a7fe] hover:bg-[#5bb7ff] active:scale-[0.98] text-slate-950 font-mono text-xs sm:text-sm font-bold transition"
              >
                <Icon icon="lucide:external-link" class="text-sm" />
                <span>live app</span>
              </a>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 hover:border-[#76c3ff]/40 active:scale-[0.98] text-gray-200 font-mono text-xs sm:text-sm font-semibold transition"
              >
                <Icon icon="mdi:github" class="text-base" />
                <span>github</span>
              </a>
            </div>
          </div>
        </article>
      {/each}
    </div>

  <!-- TAB 2: LIVE PRODUCTION & OPEN SOURCE -->
  {:else if activeTab === "production"}
    <div
      class="col-start-1 row-start-1 space-y-9"
      in:fade={{ duration: 240, delay: 90, easing: cubicOut }}
      out:fade={{ duration: 150, easing: cubicOut }}
    >
      <!-- Live Production Deliveries (Compact on laptop, generous on large desktop) -->
      <div>
        <h2 class="font-mono text-base sm:text-lg font-bold text-gray-200 mb-4 flex items-center gap-2">
          <Icon icon="lucide:globe" class="text-[#76c3ff]" />
          <span>shipped client &amp; production platforms</span>
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 xl:gap-6 max-w-5xl xl:max-w-none">
          {#each productionWork as item, i (item.id)}
            <article
              in:fly={{ y: 14, duration: 340, delay: i * 70, easing: cubicOut }}
              class="group flex flex-col bg-[#0a101f]/90 border border-white/10 hover:border-[#76c3ff]/45 rounded-tl-2xl rounded-br-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,0,0,0.5)]"
            >
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="relative h-40 md:h-44 xl:h-56 w-full overflow-hidden {item.imageContain ? 'bg-white p-4 flex items-center justify-center' : 'bg-[#070b14] block'} border-b border-white/5"
              >
                <img
                  src={item.image}
                  alt="{item.name} live preview"
                  loading="lazy"
                  class="{item.imageContain ? 'max-h-full max-w-full object-contain' : 'w-full h-full object-cover object-top'} group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </a>

              <div class="flex-1 flex flex-col p-4 xl:p-5">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <h3 class="font-mono text-base xl:text-lg font-bold text-white leading-snug">
                      {item.name}
                    </h3>
                    <p class="font-mono text-xs text-[#76c3ff] mt-0.5">
                      {item.role}
                    </p>
                  </div>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 font-mono text-[10px] font-semibold text-emerald-300 shrink-0 mt-0.5">
                    ● live
                  </span>
                </div>

                <p class="font-mono text-xs xl:text-sm text-gray-300 mt-2.5 leading-relaxed">
                  {item.summary}
                </p>

                <div class="flex flex-wrap gap-1.5 mt-3">
                  {#each item.tags as tag}
                    <span class="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 font-mono text-[11px] text-gray-300">
                      {tag}
                    </span>
                  {/each}
                </div>

                <div class="mt-auto pt-4 flex flex-wrap gap-2.5">
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 xl:py-2 rounded-lg bg-[#39a7fe] hover:bg-[#5bb7ff] active:scale-[0.98] text-slate-950 font-mono text-xs xl:text-sm font-bold transition"
                  >
                    <Icon icon="lucide:external-link" class="text-sm" />
                    <span>{item.liveLabel}</span>
                  </a>
                  {#if item.secondaryUrl && item.secondaryLabel}
                    <a
                      href={item.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-1.5 px-3.5 py-1.5 xl:py-2 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 active:scale-[0.98] text-gray-200 font-mono text-xs xl:text-sm font-semibold transition"
                    >
                      <Icon icon="lucide:external-link" class="text-sm" />
                      <span>{item.secondaryLabel}</span>
                    </a>
                  {/if}
                </div>
              </div>
            </article>
          {/each}
        </div>
      </div>

      <!-- Open Source Engineering (108 Merged Upstream PRs) -->
      <div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h2 class="font-mono text-base sm:text-lg font-bold text-gray-200 flex items-center gap-2">
            <Icon icon="octicon:git-merge-16" class="text-[#76c3ff]" />
            <span>open-source engineering — 108 merged upstream PRs</span>
          </h2>
          <p class="font-mono text-xs text-gray-400">
            click any repo to verify merged PRs on github
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {#each openSourceRepos as item, i (item.repo)}
            <a
              href={item.prsUrl}
              target="_blank"
              rel="noopener noreferrer"
              in:fly={{ y: 10, duration: 280, delay: 90 + i * 35, easing: cubicOut }}
              class="group flex flex-col p-4 rounded-xl bg-[#0a101f]/80 border border-white/10 hover:border-[#76c3ff]/50 hover:bg-[#0d162a] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-sm font-bold text-white group-hover:text-[#76c3ff] transition truncate">
                  {item.repo}
                </span>
                <span class="px-2 py-0.5 rounded-md bg-[#76c3ff]/15 text-[#76c3ff] font-mono text-xs font-bold shrink-0">
                  {item.count} {item.count === 1 ? "PR" : "PRs"}
                </span>
              </div>
              <p class="font-mono text-xs text-gray-400 mt-2 leading-relaxed">
                {item.summary}
              </p>
              <span class="mt-auto pt-3 inline-flex items-center gap-1 font-mono text-[11px] text-[#76c3ff]/80 group-hover:text-[#76c3ff]">
                <span>inspect merged PRs</span>
                <Icon icon="lucide:arrow-up-right" class="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>
          {/each}
        </div>
      </div>
    </div>

  <!-- TAB 3: HACKATHON WINS -->
  {:else if activeTab === "hackathons"}
    <div
      class="col-start-1 row-start-1 grid grid-cols-1 md:grid-cols-3 gap-6"
      in:fade={{ duration: 240, delay: 90, easing: cubicOut }}
      out:fade={{ duration: 150, easing: cubicOut }}
    >
      {#each hackathonWins as win, i (win.id)}
        <article
          in:fly={{ y: 14, duration: 340, delay: i * 65, easing: cubicOut }}
          class="group flex flex-col bg-[#0a101f]/90 border border-white/10 hover:border-amber-400/45 rounded-tl-2xl rounded-br-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
        >
          <div class="relative aspect-[16/10] w-full overflow-hidden bg-[#070b14]">
            <img
              src={win.image}
              alt={win.name}
              loading="lazy"
              class="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            />
            <span
              class="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-sm border border-amber-400/40 font-mono text-xs font-bold text-amber-300"
            >
              <Icon icon="noto:trophy" class="text-sm" />
              <span>{win.placement}</span>
            </span>
          </div>

          <div class="flex-1 flex flex-col p-5">
            <h2 class="font-mono text-xl font-bold text-white">{win.name}</h2>
            <p class="font-mono text-xs text-[#76c3ff] mt-0.5">{win.event}</p>
            <p class="font-mono text-xs sm:text-sm text-gray-300 mt-2.5 leading-relaxed">
              {win.summary}
            </p>

            <div class="mt-auto pt-5 flex items-center gap-3">
              <a
                href={win.tweetUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#39a7fe] hover:bg-[#5bb7ff] active:scale-[0.98] text-slate-950 font-mono text-xs sm:text-sm font-bold transition"
              >
                <Icon icon="lucide:award" class="text-sm" />
                <span>announcement</span>
              </a>
              {#if win.repoUrl}
                <a
                  href={win.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 active:scale-[0.98] text-gray-200 font-mono text-xs sm:text-sm font-semibold transition"
                >
                  <Icon icon="mdi:github" class="text-base" />
                  <span>github</span>
                </a>
              {/if}
            </div>
          </div>
        </article>
      {/each}
    </div>

  <!-- TAB 4: 3D RENDERS -->
  {:else}
    <div
      class="col-start-1 row-start-1 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl"
      in:fade={{ duration: 240, delay: 90, easing: cubicOut }}
      out:fade={{ duration: 150, easing: cubicOut }}
    >
      {#each renders3D as render, i (render.id)}
        <article
          in:fly={{ y: 14, duration: 340, delay: i * 70, easing: cubicOut }}
          class="group flex flex-col bg-[#0a101f]/90 border border-white/10 hover:border-[#76c3ff]/45 rounded-tl-2xl rounded-br-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1"
        >
          <button
            type="button"
            on:click={() => (activeRender = render)}
            class="relative aspect-[16/11] w-full overflow-hidden bg-black cursor-zoom-in"
            aria-label="Open {render.name} in HD lightbox"
          >
            <img
              src={render.image}
              alt={render.name}
              loading="lazy"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <span
              class="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm border border-white/15 font-mono text-xs text-gray-100"
            >
              <Icon icon="lucide:maximize-2" class="text-xs text-[#76c3ff]" />
              <span>inspect hd</span>
            </span>
          </button>

          <div class="p-5 flex items-center justify-between gap-4">
            <div>
              <h2 class="font-mono text-lg font-bold text-white">
                {render.name}
              </h2>
              <p class="font-mono text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
                <Icon icon="logos:blender" class="text-sm" />
                <span>{render.tool}</span>
              </p>
            </div>
            <div class="flex items-center gap-2.5">
              <a
                href={render.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 font-mono text-xs text-gray-200 transition"
              >
                <Icon icon="lucide:instagram" class="text-sm text-[#76c3ff]" />
                <span>ig</span>
              </a>
              <a
                href={render.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/10 font-mono text-xs text-gray-200 transition"
              >
                <Icon icon="lucide:external-link" class="text-sm text-[#76c3ff]" />
                <span>behance</span>
              </a>
            </div>
          </div>
        </article>
      {/each}
    </div>
  {/if}
  </div>
</section>

<!-- Project Detail Modal (Compact Side-by-Side Header so full info fits at first glance) -->
{#if activeProject}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-4"
    transition:fade={{ duration: 180 }}
    role="dialog"
    aria-modal="true"
    aria-label="{activeProject.name} project details"
  >
    <button
      type="button"
      on:click={() => (activeProject = null)}
      aria-label="Close project details backdrop"
      class="fixed inset-0 bg-black/80 backdrop-blur-md cursor-default"
    />
    <div
      class="relative z-10 w-full max-w-2xl max-h-[88dvh] overflow-y-auto bg-[#0b1120] border border-[#76c3ff]/30 rounded-tl-2xl rounded-br-2xl shadow-2xl p-5 sm:p-6"
      transition:scale={{ duration: 220, start: 0.95, easing: cubicOut }}
    >
      <!-- Close button -->
      <button
        type="button"
        on:click={() => (activeProject = null)}
        aria-label="Close project details"
        class="absolute top-4 right-4 p-1.5 rounded-lg bg-white/[0.06] text-gray-300 hover:text-white hover:bg-white/15 transition"
      >
        <Icon icon="lucide:x" class="text-lg" />
      </button>

      <!-- Compact Split Header (Thumbnail + Title/Summary side-by-side) -->
      <div class="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start pr-8">
        <div
          class="w-full sm:w-52 aspect-[16/10] rounded-xl overflow-hidden bg-[#070b14] border border-white/10 shrink-0"
        >
          <img
            src={activeProject.image}
            alt={activeProject.name}
            class="w-full h-full object-cover object-top"
          />
        </div>

        <div class="min-w-0">
          <span class="font-mono text-[11px] text-[#76c3ff] uppercase tracking-wider font-semibold">
            {activeProject.category}
          </span>
          <h3 class="font-mono text-xl sm:text-2xl font-bold text-white mt-0.5">
            {activeProject.name}
          </h3>
          <p class="font-mono text-xs sm:text-sm text-gray-300 mt-1.5 leading-relaxed">
            {activeProject.summary}
          </p>
        </div>
      </div>

      <!-- Key Highlights (Immediately visible without scrolling) -->
      <ul class="space-y-2 mt-5 pt-4 border-t border-white/10">
        {#each activeProject.highlights as point}
          <li class="flex items-start gap-2.5 font-mono text-xs sm:text-sm text-gray-300 leading-relaxed">
            <Icon icon="lucide:check-circle-2" class="text-[#76c3ff] text-base shrink-0 mt-0.5" />
            <span>{point}</span>
          </li>
        {/each}
      </ul>

      <!-- Tech Pills & CTAs -->
      <div class="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-white/10">
        <div class="flex flex-wrap gap-1.5">
          {#each activeProject.stack as tech}
            <span class="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 font-mono text-xs text-gray-200">
              {tech}
            </span>
          {/each}
        </div>

        <div class="flex items-center gap-2.5">
          <a
            href={activeProject.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#39a7fe] hover:bg-[#5bb7ff] active:scale-[0.98] text-slate-950 font-mono text-xs sm:text-sm font-bold transition"
          >
            <Icon icon="lucide:external-link" class="text-sm" />
            <span>open live app</span>
          </a>
          <a
            href={activeProject.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 bg-white/[0.05] hover:bg-white/10 active:scale-[0.98] text-gray-100 font-mono text-xs sm:text-sm font-semibold transition"
          >
            <Icon icon="mdi:github" class="text-base" />
            <span>source</span>
          </a>
        </div>
      </div>
    </div>
  </div>
{/if}

<!-- 3D Render HD Lightbox Modal -->
{#if activeRender}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-4"
    transition:fade={{ duration: 180 }}
    role="dialog"
    aria-modal="true"
    aria-label="{activeRender.name} HD preview"
  >
    <button
      type="button"
      on:click={() => (activeRender = null)}
      aria-label="Close HD preview backdrop"
      class="fixed inset-0 bg-black/85 backdrop-blur-md cursor-default"
    />
    <div
      class="relative z-10 w-full max-w-4xl bg-[#0b1120] border border-[#76c3ff]/30 rounded-tl-2xl rounded-br-2xl overflow-hidden shadow-2xl"
      transition:scale={{ duration: 220, start: 0.95, easing: cubicOut }}
    >
      <div class="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#070b14]">
        <div>
          <h3 class="font-mono text-base font-bold text-white">{activeRender.name}</h3>
          <p class="font-mono text-xs text-gray-400">{activeRender.tool} · HD Render</p>
        </div>
        <div class="flex items-center gap-2.5">
          <a
            href={activeRender.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 font-mono text-xs text-gray-200 transition"
          >
            <Icon icon="lucide:external-link" class="text-xs" />
            <span>behance</span>
          </a>
          <button
            type="button"
            on:click={() => (activeRender = null)}
            aria-label="Close HD preview"
            class="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition"
          >
            <Icon icon="lucide:x" class="text-xl" />
          </button>
        </div>
      </div>
      <div class="bg-black flex items-center justify-center max-h-[76dvh] overflow-hidden">
        <img
          src={activeRender.image}
          alt={activeRender.name}
          class="max-h-[76dvh] w-auto object-contain"
        />
      </div>
    </div>
  </div>
{/if}
