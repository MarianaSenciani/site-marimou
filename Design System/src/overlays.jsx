import React, { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button, IconButton } from './components'
import { Dialog, DialogClose, DialogTrigger, DialogTitle, DialogContent } from './components/ui/dialog'
import { Tooltip as UiTooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './components/ui/tooltip'

export function Overlay({trigger,title,children}) {
  return <Dialog><DialogTrigger asChild><Button>{trigger}</Button></DialogTrigger><DialogContent showCloseButton={false} aria-describedby={undefined} className="mm-overlay">
    <header><DialogTitle>{title}</DialogTitle><DialogClose asChild><IconButton label="Fechar"><X size={16}/></IconButton></DialogClose></header>
    {children}
  </DialogContent></Dialog>
}
export function Tooltip({label,children}) {
  return <TooltipProvider delayDuration={150}><UiTooltip><TooltipTrigger asChild><IconButton label={label}>?</IconButton></TooltipTrigger><TooltipContent>{children}</TooltipContent></UiTooltip></TooltipProvider>
}

export function Toast({message,trigger}) {
  const [visible,setVisible]=useState(false),timer=useRef()
  useEffect(()=>()=>clearTimeout(timer.current),[])
  return <div><Button onClick={()=>{setVisible(true);clearTimeout(timer.current);timer.current=setTimeout(()=>setVisible(false),3000)}}>{trigger}</Button><div role="status">{visible&&<p className="mm-alert">{message}</p>}</div></div>
}

