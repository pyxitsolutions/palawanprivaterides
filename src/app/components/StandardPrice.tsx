
import { useCurrency } from '../context/CurrencyContext';

type Size = 'sm' | 'md' | 'lg';
type Variant = 'dark' | 'light';

interface StandardPriceProps {
  amount: number;
  size?: Size;
  variant?: Variant;
  showLabel?: boolean;
}

const priceSize: Record<Size, string> = {
  sm: 'text-xl font-black',
  md: 'text-2xl font-black',
  lg: 'text-4xl font-black',
};

export function StandardPrice({
  amount,
  size = 'md',
  variant = 'light',
  showLabel = false,
}: StandardPriceProps) {
  const { convertPrice } = useCurrency();

  const mainColor =
    variant === 'dark' ? 'text-[#e8a020]' : 'text-[#c8870f]';

  return (
    <div>
      {showLabel && (
        <p className="text-xs text-gray-400 mb-0.5">
        </p>
      )}

      <p className={`${priceSize[size]} ${mainColor} leading-none`}>
        {convertPrice(amount)}
      </p>
    </div>
  );
}
