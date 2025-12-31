
import { cn } from '@/lib/utils';

interface Props {
    amount: number | undefined;
    className?: string;
}
const PriceFormater = ({ amount, className }: Props) => {
    const formattedPrice = new Number(amount).toLocaleString("en-US", {
        currency: "ZMK",
        style: "currency",
        minimumFractionDigits: 2,
    })
    return (
        <span
            className={cn("text-sm font-semibold text-black", className)}
        >
            {formattedPrice}
        </span>
    )
}

export default PriceFormater