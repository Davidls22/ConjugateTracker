import type { ReactNode } from "react";

export function Card({children}:{children: ReactNode}){
    return <div className="rounded-xl border p-4 bg-white">{children}</div>
}