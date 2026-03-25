import type { ButtonHTMLAttributes } from "react"

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
    const {className='', ...rest} = props;
  return (
    <button 
    className={
        `inline-flex items-center justify-center rounded-lg px-4 py-2 border ` +
        `hover:bg-gray-50 active:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed ` +
        className
    }
    {...rest}
    />
  )
}
