/**
 * Prisma Mongo soft-delete filters.
 *
 * `$eq: deleted_at null` does NOT match documents where the field is missing.
 * Active rows are either unset or explicitly null — same as `!record.deletedAt` in JS.
 *
 * Do not use `as const` here: Prisma `WhereInput.OR` / `AND` require mutable arrays.
 */

export const mongoSoftDeleteActiveWhere = {
  OR: [{ deletedAt: null }, { deletedAt: { isSet: false } }],
}

export const mongoSoftDeleteDeletedWhere = {
  AND: [{ deletedAt: { isSet: true } }, { NOT: { deletedAt: null } }],
}
