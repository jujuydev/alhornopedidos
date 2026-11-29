import type { Product } from '../../domain/entities/product'
import type { ProductDetail, SellerOffer } from '../../domain/entities/product-detail'
import type { Seller } from '../../domain/entities/seller'

/** Raw product list item as returned by the BFF (snake_case). */
export interface MarketplaceProductApi {
  product_id: string
  name: string
  description: string | null
  base_uom_code: string
  category_id: string | null
  category_name: string | null
  section_name: string
  section_position: number | null
  section_product_position: number | null
  variant_id: string
  sku: string
  /** Ruta relativa a ``public/`` (ej. ``assets/products/pan-dulce.jpg``); null sin foto. */
  image?: string | null
  variant_name: string | null
  seller_id: string
  seller_name: string | null
  sale_price: string
  sale_currency: string
  list_price: string | null
  is_promo: boolean
}

/** Raw paginated product list as returned by the BFF (snake_case). */
export interface MarketplaceProductPageApi {
  items: MarketplaceProductApi[]
  page: number
  page_size: number
  total: number
}

/** Raw seller as returned by the BFF (snake_case). */
export interface SellerApi {
  id: string
  name: string
  legal_name: string | null
}

/** Raw sale offer of a product detail as returned by the BFF (snake_case). */
export interface SellerOfferApi {
  company_id: string
  seller_name: string | null
  variant_id: string
  variant_name: string | null
  sale_price: string | null
  sale_currency: string | null
  list_price: string | null
  is_promo: boolean
}

/** Raw product detail as returned by the BFF (snake_case). */
export interface MarketplaceProductDetailApi {
  product_id: string
  name: string
  description: string | null
  base_uom_code: string
  category_id: string | null
  category_name: string | null
  is_own: boolean
  offers: SellerOfferApi[]
}

export class MarketplaceMapper {
  static toProduct(item: MarketplaceProductApi): Product {
    return {
      productId: item.product_id,
      name: item.name,
      description: item.description,
      baseUomCode: item.base_uom_code,
      categoryId: item.category_id,
      categoryName: item.category_name,
      sectionName: item.section_name,
      sectionPosition: item.section_position,
      sectionProductPosition: item.section_product_position,
      variantId: item.variant_id,
      sku: item.sku,
      image: item.image ?? null,
      variantName: item.variant_name,
      sellerId: item.seller_id,
      sellerName: item.seller_name,
      salePrice: item.sale_price,
      saleCurrency: item.sale_currency,
      listPrice: item.list_price,
      isPromo: item.is_promo,
    }
  }

  static toSeller(item: SellerApi): Seller {
    return {
      id: item.id,
      name: item.name,
      legalName: item.legal_name,
    }
  }

  static toSellerOffer(offer: SellerOfferApi): SellerOffer {
    return {
      companyId: offer.company_id,
      sellerName: offer.seller_name,
      variantId: offer.variant_id,
      variantName: offer.variant_name,
      salePrice: offer.sale_price,
      saleCurrency: offer.sale_currency,
      listPrice: offer.list_price,
      isPromo: offer.is_promo,
    }
  }

  static toProductDetail(item: MarketplaceProductDetailApi): ProductDetail {
    return {
      productId: item.product_id,
      name: item.name,
      description: item.description,
      baseUomCode: item.base_uom_code,
      categoryId: item.category_id,
      categoryName: item.category_name,
      isOwn: item.is_own,
      offers: item.offers.map(MarketplaceMapper.toSellerOffer),
    }
  }
}
