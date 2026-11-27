<script lang="ts">
  import Icon from "@iconify/svelte";
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { openCvModal } from "$lib/stores/cvModal";

  const EMAIL = "damilolaoyeniyi13@gmail.com";
  let copied = false;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  const socials = [
    {
      name: "github",
      href: "https://github.com/grzdev",
      icon: "teenyicons:github-solid",
    },
    {
      name: "linkedin",
      href: "https://www.linkedin.com/in/dami-oyeniyi-97805b23a/",
      icon: "fa:linkedin",
    },
    {
      name: "gmail",
      href: `mailto:${EMAIL}?subject=Let's%20Work%20Together!`,
      icon: "bxl:gmail",
    },
    {
      name: "x / twitter",
      href: "https://x.com/3sentry5",
      icon: "prime:twitter",
    },
    {
      name: "discord",
      href: "https://discord.com/users/752124227720577094",
      icon: "simple-icons:discord",
    },
    {
      name: "instagram",
      href: "https://www.instagram.com/dmidev_/?next=%2F",
      icon: "teenyicons:instagram-solid",
    },
  ];
</script>

<section
  class="flex-1 flex items-center justify-center px-5 sm:px-8 py-6 md:py-0"
>
  <div class="w-full max-w-2xl flex flex-col items-center text-center">
    <div in:fly={{ y: 10, duration: 300, easing: cubicOut }}>
      <p class="font-mono text-xs uppercase tracking-widest text-[#76c3ff] mb-2">
        get in touch
      </p>
      <h1 class="font-mono text-2xl sm:text-4xl font-bold text-white leading-tight">
        let's make great stuff together.
      </h1>
    </div>

    <div
      in:fly={{ y: 14, duration: 360, delay: 70, easing: cubicOut }}
      class="w-full mt-7 p-6 sm:p-8 bg-[#0a101f]/90 border border-[#76c3ff]/25 rounded-tl-2xl rounded-br-2xl shadow-2xl shadow-black/50 space-y-6"
    >
      <!-- One-click Copy Email Bar -->
      <div
        class="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10"
      >
        <div class="flex items-center gap-2.5 min-w-0">
          <Icon icon="lucide:mail" class="text-[#76c3ff] text-lg shrink-0" />
          <span class="font-mono text-xs sm:text-sm text-gray-200 truncate">
            {EMAIL}
          </span>
        </div>

        <button
          type="button"
          on:click={copyEmail}
          class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold active:scale-95 transition-all duration-200 shrink-0 {copied
            ? 'bg-emerald-400 text-slate-950 scale-[1.03]'
            : 'bg-[#39a7fe] hover:bg-[#5bb7ff] text-slate-950'}"
        >
          <Icon icon={copied ? "lucide:check" : "lucide:copy"} class="text-sm" />
          <span>{copied ? "copied!" : "copy email"}</span>
        </button>
      </div>

      <!-- Tactile Social Grid (trimmed concentric 3D shell) -->
      <div class="grid grid-cols-3 gap-5 sm:gap-6 pt-1">
        {#each socials as social, i}
          <a
            href={social.href}
            target={social.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            in:fly={{ y: 10, duration: 280, delay: 100 + i * 35, easing: cubicOut }}
            class="flex flex-col items-center gap-2 group"
          >
            <div class="social-3d">
              <span>
                <Icon icon={social.icon} />
              </span>
            </div>
            <span class="font-mono text-xs sm:text-sm text-gray-300 group-hover:text-white font-semibold transition-colors">
              {social.name}
            </span>
          </a>
        {/each}
      </div>

      <!-- Quick CV Preview Footer -->
      <div class="pt-2 border-t border-white/10 flex justify-center">
        <button
          type="button"
          on:click={openCvModal}
          class="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-[#76c3ff] hover:text-white font-semibold transition-colors group"
        >
          <Icon icon="mdi:file-document-outline" class="text-base" />
          <span>preview or download my cv</span>
          <Icon icon="lucide:arrow-right" class="text-sm group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  </div>
</section>

<style>
  .social-3d {
    padding: 2px 3px 3px 3px;
    background-color: #111622;
    border: 1px solid rgba(255, 255, 255, 0.65);
    border-radius: 1.05rem;
    transition: border-color 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  a:hover .social-3d {
    border-color: rgba(118, 195, 255, 0.9);
  }

  .social-3d > span {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 3.3rem;
    height: 2.25rem;
    background: linear-gradient(304deg, #0c2038 0%, #39a7fe 100%);
    border-radius: 0.88rem;
    font-size: 1.3rem;
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.85);
    transform: translateY(-3px);
    box-shadow: 0 3px 0 0 rgba(211, 209, 209, 0.92);
    transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1),
      filter 0.22s ease;
  }

  a:hover .social-3d > span {
    transform: translateY(0);
    box-shadow: 0 0 0 0 rgba(211, 209, 209, 0.92);
    filter: brightness(1.07);
  }

  a:active .social-3d > span {
    transform: translateY(1px) scale(0.97);
  }
</style>
