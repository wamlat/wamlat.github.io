<script lang="ts">
  import Seo from "$lib/components/Seo.svelte";
</script>

<Seo title="Sohum Sukhatankar – Resume" description="I just like learning." />

<section class="layout-md py-8">
  <h2 class="heading2">Education</h2>

  <div class="mb-4">
    <div class="flex justify-between items-end">
      <h3 class="text-black text-lg">Harvard University</h3>
      <div class="text-neutral-500 mb-0.5">2027 — 2028</div>
    </div>
    <p class="byline">S.M. in Computer Science</p>
  </div>

  <div class="mb-4">
    <div class="flex justify-between items-end">
      <h3 class="text-black text-lg">Harvard University</h3>
      <div class="text-neutral-500 mb-0.5">2024 — 2026</div>
    </div>
    <p class="byline">A.B. in Computer Science and Mathematics</p>
  </div>

  <h4 class="font-medium mt-4 mb-1">Undergraduate technical coursework:</h4>
  <ul>
    <li>CS 50: Intro to CS</li>
    <li>CS 61: Systems Programming</li>
    <li>CS 120: Algorithms</li>
    <li>CS 1810: Machine Learning</li>
    <li>AM 226: [Graduate] Computational Neuroscience</li>
    <li>MIT 18.337: [Graduate] Parallel Computing and Scientific ML</li>
    <li>Math 21a: Multivariable Calculus</li>
    <li>Math 21b: Linear Algebra</li>
    <li>Math 55b: Honors Topology, Real Analysis, and Complex Analysis</li>
    <li>Math 123: Algebra II - Theory of Rings and Fields</li>
    <li>Math 155R: Combinatorics</li>
    <li>Stat 110: Probability</li>
    <li>Stat 111: Statistical Inference</li>
  </ul>
</section>

<style lang="postcss">
  ul {
    @apply list-disc pl-7 marker:text-neutral-400;
  }

  .byline {
    @apply font-serif italic;
  }
</style>
