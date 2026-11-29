/** Generic paginated envelope shared by every list endpoint of the BFF. */
export interface Page<T> {
  items: T[]
  page: number
  pageSize: number
  total: number
}
