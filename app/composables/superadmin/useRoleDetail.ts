import {
  ROLE_DETAIL_LOAD_FAILED,
  ROLE_DETAIL_MANAGE_ALL_HINT,
  ROLE_DETAIL_SAVE_FAILED,
  ROLE_DETAIL_SAVE_SUCCESS,
  ROLE_MANAGE_ALL_PERMISSION_KEY,
} from '~/constants/rbac/roleDetailMessages'
import type { RoleItem } from '~/types/rbac/role'
import { groupPermissionsBySubject } from '~/utils/rbac/groupPermissionsBySubject'
import { usePermissions } from './usePermissions'
import { useRoles } from './useRoles'

export const useRoleDetail = (roleId: string) => {
  const { fetchRole, updateRole } = useRoles()
  const { permissions, fetchPermissions } = usePermissions()

  const loading = ref(true)
  const saving = ref(false)
  const formError = ref('')
  const successMessage = ref('')
  const role = ref<RoleItem | null>(null)
  const form = reactive({
    name: '',
    description: '',
  })
  const selectedPermissionIds = ref<string[]>([])

  const groupedPermissions = computed(() => groupPermissionsBySubject(permissions.value))

  const hasManageAllSelected = computed(() => {
    const manageAll = permissions.value.find(
      (permission) => permission.key === ROLE_MANAGE_ALL_PERMISSION_KEY
    )
    if (!manageAll) {
      return false
    }
    return selectedPermissionIds.value.includes(manageAll.id)
  })

  const manageAllHint = computed(() =>
    hasManageAllSelected.value ? ROLE_DETAIL_MANAGE_ALL_HINT : ''
  )

  const loadRoleDetail = async () => {
    loading.value = true
    formError.value = ''
    successMessage.value = ''
    try {
      await fetchPermissions()
      role.value = await fetchRole(roleId)
      form.name = role.value.name
      form.description = role.value.description || ''
      selectedPermissionIds.value = [...role.value.permissionIds]
    } catch (error: unknown) {
      const err = error as { data?: { message?: string }; message?: string }
      formError.value = err.data?.message || err.message || ROLE_DETAIL_LOAD_FAILED
      console.error('[useRoleDetail] load failed', { error: formError.value })
    } finally {
      loading.value = false
    }
  }

  const handleSave = async () => {
    if (!role.value) {
      return
    }
    saving.value = true
    formError.value = ''
    successMessage.value = ''
    try {
      role.value = await updateRole(role.value.id, {
        name: form.name,
        description: form.description,
        permissionIds: selectedPermissionIds.value,
      })
      form.name = role.value.name
      form.description = role.value.description || ''
      selectedPermissionIds.value = [...role.value.permissionIds]
      successMessage.value = ROLE_DETAIL_SAVE_SUCCESS
    } catch (error: unknown) {
      const err = error as { data?: { message?: string }; message?: string }
      formError.value = err.data?.message || err.message || ROLE_DETAIL_SAVE_FAILED
      console.error('[useRoleDetail] save failed', { error: formError.value })
    } finally {
      saving.value = false
    }
  }

  return {
    loading,
    saving,
    formError,
    successMessage,
    role,
    form,
    selectedPermissionIds,
    groupedPermissions,
    hasManageAllSelected,
    manageAllHint,
    loadRoleDetail,
    handleSave,
  }
}
