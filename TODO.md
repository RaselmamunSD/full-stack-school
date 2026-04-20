# Task: Add Missing Error Components and Improve Refreshing UX

## Steps:
1. **Update src/lib/actions.ts**: Return specific error messages instead of generic boolean. Uncomment revalidatePath calls.
2. **Create src/components/ErrorBoundary.tsx**: Implement React ErrorBoundary with fallback UI and retry.
3. **Create src/components/LoadingSkeleton.tsx**: Reusable skeleton for forms/tables during loading/refresh.
4. **Update src/components/FormModal.tsx**: Add error toasts, wrap forms in ErrorBoundary + Suspense, use Skeleton for loading, handle detailed errors.
5. **Update form files (StudentForm.tsx, TeacherForm.tsx, etc.)**: Display server action errors below submit button.
6. **Add global ErrorBoundary**: Wrap in src/app/layout.tsx.
7. **Test**: Trigger errors (duplicates, invalid data), verify toasts, refresh, skeletons.
8. **attempt_completion**

*Progress: 1. Update src/lib/actions.ts - COMPLETED, 2. Create src/components/ErrorBoundary.tsx - COMPLETED, 3. Create src/components/LoadingSkeleton.tsx - COMPLETED*

