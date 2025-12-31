"use client";

import { Loader2 } from "lucide-react";
import Title from "./Title";

export default function LoaderSpinner() {
    return (
        <div className="space-x-2 flex justify-center bottom-40 items-center text-rose-600 animate-pulse">
            <Loader2 className='w-5 h-5 animate-spin' />
            <span>Product is loading....</span>
        </div>
    );
}
