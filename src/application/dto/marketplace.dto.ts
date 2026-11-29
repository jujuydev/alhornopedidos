/** Input para el caso de uso "listar productos del marketplace". */
export interface ListProductsQuery {
  page?: number
  pageSize?: number
  seller?: string
}
