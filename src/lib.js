export function address(value){
 const s=value.trim()
 const url=new URL(s.includes('://')?s:'http://'+s)
 if(!/^https?:$/.test(url.protocol)||url.pathname!=='/'||url.username||url.password||url.search||url.hash)throw Error('Введите адрес сервера без пути')
 return url.origin
}
export function options(values){
 if(values.length<2||values.length>20||new Set(values).size!==values.length)throw Error('Нужно от 2 до 20 разных вариантов')
 return values.sort()
}
