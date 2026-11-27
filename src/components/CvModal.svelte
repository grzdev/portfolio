<script lang="ts">
  import Icon from "@iconify/svelte";
  import { fade, scale } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import {
    cvModalOpen,
    closeCvModal,
    CV_URL,
    CV_FILENAME,
  } from "$lib/stores/cvModal";

  function handleKeydown(event: KeyboardEvent) {
    if ($cvModalOpen && event.key === "Escape") {
      closeCvModal();
    }
  }
</script>

<svelte:window on:keydown={handleKeydown} />

{#if $cvModalOpen}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    transition:fade={{ duration: 180 }}
    role="dialog"
    aria-modal="true"
    aria-label="CV Preview"
  >
    <button
      type="button"
      on:click={closeCvModal}
      aria-label="Close CV preview backdrop"
      class="fixed inset-0 bg-black/80 backdrop-blur-md cursor-default"
    />
    <div
      class="relative z-10 w-full max-w-4xl h-[88dvh] bg-[#0b1120] border border-[#76c3ff]/30 rounded-tl-2xl rounded-br-2xl shadow-2xl shadow-[#76c3ff]/10 flex flex-col overflow-hidden"
      transition:scale={{ duration: 220, start: 0.95, easing: cubicOut }}
    >
      <!-- Modal Header -->
      <div
        class="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#070b14]"
      >
        <div class="flex items-center gap-2.5 min-w-0">
          <Icon
            icon="mdi:file-document-outline"
            class="text-[#76c3ff] text-xl shrink-0"
          />
          <span class="font-mono text-sm sm:text-base font-semibold text-gray-100 truncate">
            {CV_FILENAME}
          </span>
        </div>

        <div class="flex items-center gap-2 sm:gap-3">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#76c3ff]/50 text-gray-200 font-mono text-xs sm:text-sm font-medium transition"
          >
            <Icon icon="lucide:external-link" class="text-sm" />
            <span>new tab</span>
          </a>

          <a
            href={CV_URL}
            download={CV_FILENAME}
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#31a4fe] hover:bg-[#52b4ff] text-slate-950 font-mono text-xs sm:text-sm font-bold transition"
          >
            <Icon icon="lucide:download" class="text-sm" />
            <span>download</span>
          </a>

          <button
            type="button"
            on:click={closeCvModal}
            aria-label="Close CV preview"
            class="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition"
          >
            <Icon icon="lucide:x" class="text-xl" />
          </button>
        </div>
      </div>

      <!-- Modal Body -->
      <div class="flex-1 bg-[#111827] relative overflow-hidden">
        <iframe
          src="{CV_URL}#view=FitH"
          title="Dami Oyeniyi CV PDF Preview"
          class="hidden sm:block w-full h-full border-0"
        />

        <!-- Clean mobile experience (mobile browsers often restrict embedded PDF iframes) -->
        <div
          class="sm:hidden h-full flex flex-col items-center justify-center text-center px-6 gap-5"
        >
          <div
            class="w-16 h-16 rounded-2xl bg-[#76c3ff]/10 border border-[#76c3ff]/30 flex items-center justify-center"
          >
            <Icon
              icon="mdi:file-pdf-box"
              class="text-4xl text-[#76c3ff]"
            />
          </div>
          <div class="space-y-1.5">
            <h3 class="font-mono text-lg font-bold text-white">
              Dami Oyeniyi — CV
            </h3>
            <p class="font-mono text-xs text-gray-400 max-w-xs">
              2-page software engineering resume with live production links and verified open-source PRs.
            </p>
          </div>
          <div class="flex flex-col w-full max-w-xs gap-3">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#31a4fe] text-slate-950 font-mono text-sm font-bold"
            >
              <Icon icon="lucide:external-link" class="text-base" />
              <span>open pdf in new tab</span>
            </a>
            <a
              href={CV_URL}
              download={CV_FILENAME}
              class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-white/5 text-gray-100 font-mono text-sm font-semibold"
            >
              <Icon icon="lucide:download" class="text-base" />
              <span>download pdf</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}
