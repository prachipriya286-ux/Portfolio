/** Renders **bold** segments inside a plain string. */
export default function Rich({text}:{text:string}){return <>{text.split('**').map((part,i)=>i%2?<strong key={i}>{part}</strong>:part)}</>}
