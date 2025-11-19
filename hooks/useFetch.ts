import { useEffect, useState } from 'react';
export function useFetch(url:string){ const [data,setData]=useState(null); const [loading,setLoading]=useState(true); useEffect(()=>{ let m=true; fetch(url).then(r=>r.json()).then(d=>m&&setData(d)).catch(()=>null).finally(()=>m&&setLoading(false)); return ()=>{m=false} },[url]); return {data,loading}; }
