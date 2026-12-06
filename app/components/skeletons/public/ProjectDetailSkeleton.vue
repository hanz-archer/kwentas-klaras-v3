<template>
  <div class="animate-pulse space-y-6 pt-10" aria-hidden="true">
    <div class="space-y-3">
      <div class="h-4 w-28 rounded bg-gray-200" />
      <div class="h-6 w-24 rounded-lg bg-gray-200" />
      <div class="h-10 w-3/4 max-w-xl rounded bg-gray-200" />
      <div class="h-6 w-1/2 max-w-md rounded bg-gray-200" />
    </div>
    <div class="flex gap-6 border-b border-gray-200 pb-3">
      <div v-for="n in 4" :key="`tab-${n}`" class="h-4 w-20 rounded bg-gray-200" />
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="space-y-6">
        <div class="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
          <div class="h-5 w-40 rounded bg-gray-200" />
          <div class="grid grid-cols-2 gap-4">
            <div v-for="n in 6" :key="`meta-${n}`" class="space-y-2">
              <div class="h-3 w-20 rounded bg-gray-200" />
              <div class="h-5 w-28 rounded bg-gray-200" />
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
          <div class="h-5 w-44 rounded bg-gray-200" />
          <div class="h-24 rounded-2xl bg-blue-50" />
          <div class="grid grid-cols-2 gap-3">
            <div v-for="n in 4" :key="`money-${n}`" class="h-16 rounded-xl bg-gray-100" />
          </div>
        </div>
      </div>
      <div class="rounded-2xl border border-gray-200 bg-white p-8 flex flex-col items-center gap-4">
        <div class="h-4 w-40 rounded bg-gray-200" />
        <div class="h-12 w-24 rounded bg-gray-200" />
        <div class="h-48 w-48 rounded-full bg-gray-200" />
      </div>
    </div>
  </div>
</template>
