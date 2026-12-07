<template>
  <div class="h-screen bg-brand-bg flex overflow-hidden">
    <SuperadminSidebar />
    <main class="flex-1 flex flex-col overflow-hidden min-w-0">
      <div class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-brand-bg">
        <SuperadminRoleDetailSkeleton v-if="loading" />
        <div v-else-if="role" class="space-y-6 max-w-5xl">
          <div
            class="sticky top-0 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3 bg-brand-bg border-b border-gray-200 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="min-w-0">
              <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 truncate">{{ role.name }}</h1>
              <p class="text-sm text-gray-500">Slug: {{ role.slug }}</p>
            </div>
            <div class="flex items-center gap-3 shrink-0">
              <NuxtLink to="/superadmin/roles" class="text-sm text-brand-blue hover:underline">
                Back to roles
              </NuxtLink>
              <button
                type="button"
                class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                :disabled="saving"
                @click="handleSave"
              >
                {{ saving ? savingLabel : saveLabel }}
              </button>
            </div>
          </div>

          <div class="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                v-model="form.name"
                class="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                placeholder="Name"
              />
              <input
                v-model="form.description"
                class="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                placeholder="Description"
              />
            </div>

            <div>
              <h2 class="text-sm font-semibold text-gray-900 mb-3">Permissions</h2>
              <p
                v-if="manageAllHint"
                class="mb-3 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2"
              >
                {{ manageAllHint }}
              </p>
              <div class="space-y-4">
                <div
                  v-for="group in groupedPermissions"
                  :key="group.subject"
                  class="border border-gray-100 rounded-lg p-3"
                >
                  <p class="text-xs font-semibold uppercase text-gray-500 mb-2">{{ group.subject }}</p>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <label
                      v-for="permission in group.items"
                      :key="permission.id"
                      class="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <input
                        type="checkbox"
                        :value="permission.id"
                        v-model="selectedPermissionIds"
                        class="rounded border-gray-300 text-brand-blue focus:ring-brand-blue"
                      />
                      <span>
                        {{ permission.label }}
                        <span class="text-gray-400">({{ permission.key }})</span>
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <p v-if="formError" class="text-sm text-red-600">{{ formError }}</p>
            <p v-if="successMessage" class="text-sm text-emerald-700">{{ successMessage }}</p>

            <div class="pt-4 border-t border-gray-100 flex items-center justify-end">
              <button
                type="button"
                class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                :disabled="saving"
                @click="handleSave"
              >
                {{ saving ? savingLabel : saveLabel }}
              </button>
            </div>
          </div>
        </div>
        <p v-else-if="formError" class="text-sm text-red-600">{{ formError }}</p>
      </div>

      <div
        v-if="role && !loading"
        class="shrink-0 border-t border-gray-200 bg-white px-4 sm:px-6 lg:px-8 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <p v-if="successMessage" class="text-sm text-emerald-700">{{ successMessage }}</p>
        <p v-else-if="formError" class="text-sm text-red-600">{{ formError }}</p>
        <p v-else class="text-sm text-gray-500">{{ saveHint }}</p>
        <button
          type="button"
          class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors sm:ml-auto"
          :disabled="saving"
          @click="handleSave"
        >
          {{ saving ? savingLabel : saveLabel }}
        </button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import SuperadminSidebar from '~/components/superadmin/Sidebar.vue'
import SuperadminRoleDetailSkeleton from '~/components/skeletons/superadmin/RoleDetailSkeleton.vue'
import { useRoleDetail } from '~/composables/superadmin/useRoleDetail'
import {
  ROLE_DETAIL_SAVE_HINT,
  ROLE_DETAIL_SAVE_LABEL,
  ROLE_DETAIL_SAVING_LABEL,
} from '~/constants/rbac/roleDetailMessages'

definePageMeta({
  layout: false,
  middleware: 'superadmin',
})

const route = useRoute()
const roleId = String(route.params.id)

const {
  loading,
  saving,
  formError,
  successMessage,
  role,
  form,
  selectedPermissionIds,
  groupedPermissions,
  manageAllHint,
  loadRoleDetail,
  handleSave,
} = useRoleDetail(roleId)

const saveLabel = ROLE_DETAIL_SAVE_LABEL
const savingLabel = ROLE_DETAIL_SAVING_LABEL
const saveHint = ROLE_DETAIL_SAVE_HINT

onMounted(async () => {
  await loadRoleDetail()
})
</script>
