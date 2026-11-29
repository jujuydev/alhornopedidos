export function toErrorMessage(cause: unknown): string {
  return cause instanceof Error ? cause.message : 'Unexpected error'
}
