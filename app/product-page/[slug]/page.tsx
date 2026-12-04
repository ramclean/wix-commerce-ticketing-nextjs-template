import { getWixClient } from '@app/hooks/useWixClientServer';
import { ProductView } from '@app/components/Product/ProductView';

// Product availability and variants are live Wix data. Resolve this route at
// request time instead of calling Wix during the build.
export const dynamic = 'force-dynamic';

export default async function StoresCategoryPage({ params }: any) {
  if (!params.slug) {
    return;
  }
  const wixClient = await getWixClient();
  const { items } = await wixClient.products
    .queryProducts()
    .eq('slug', decodeURIComponent(params.slug))
    .limit(1)
    .find();
  const product = items[0];
  return <ProductView product={product} />;
}
