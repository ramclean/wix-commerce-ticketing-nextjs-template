'use client';
import { useUI } from '@app/components/Provider/context';
import { useCart } from '@app/hooks/useCart';
import { cart } from '@wix/ecom';

export const CartBag = () => {
  const { setSidebarView, toggleSidebar } = useUI();
  const { data, isLoading } = useCart();
  const itemsCount = !isLoading
    ? data?.lineItems?.reduce(
        (count: number, item: cart.LineItem) => count + item.quantity!,
        0
      )
    : 0;
  return (
    <button
      onClick={() => {
        setSidebarView('CART_VIEW');
        toggleSidebar();
      }}
      className="relative mt-2 inline-flex h-11 min-w-[44px] items-center justify-center gap-1 border-2 border-red-500 bg-black px-2 font-bold text-red-500 transition-colors duration-300 hover:bg-red-500 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:h-12 sm:min-w-[48px]"
      aria-label={`Cart items: ${itemsCount}`}
    >
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        ></path>
      </svg>
      {itemsCount! > 0 && <span className="text-xs">{itemsCount}</span>}
    </button>
  );
};
