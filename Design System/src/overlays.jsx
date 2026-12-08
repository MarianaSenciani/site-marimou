import React, { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button, IconButton } from './components'
import { Dialog, DialogClose, DialogTrigger, DialogTitle, DialogContent } from './components/ui/dialog'
import { Sheet, SheetClose, SheetTrigger, SheetTitle, SheetContent } from './components/ui/sheet'
import { Popover as UiPopover, PopoverTrigger, PopoverContent } from './components/ui/popover'
import { Tooltip as UiTooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './components/ui/tooltip'

export function Overlay({trigger,title,children,sheet=false}) {
  const [Root,Trigger,Content,Title,Close]=sheet?[Sheet,SheetTrigger,SheetContent,SheetTitle,SheetClose]:[Dialog,DialogTrigger,DialogContent,DialogTitle,DialogClose]
  return <Root><Trigger asChild><Button>{trigger}</Button></Trigger><Content showCloseButton={false} aria-describedby={undefined} className="mm-overlay">
    <header><Title>{title}</Title><Close asChild><IconButton label="Fechar"><X size={16}/></IconButton></Close></header>
    {children}
  </Content></Root>
}
export function Popover({label,children}) {
  return <UiPopover><PopoverTrigger asChild><Button variant="secondary">{label}</Button></PopoverTrigger><PopoverContent align="start" className="mm-popover-content">{children}</PopoverContent></UiPopover>
}
export function Tooltip({label,children}) {
  return <TooltipProvider delayDuration={150}><UiTooltip><TooltipTrigger asChild><IconButton label={label}>?</IconButton></TooltipTrigger><TooltipContent>{children}</TooltipContent></UiTooltip></TooltipProvider>
}

export function Toast({message,trigger}) {
  const [visible,setVisible]=useState(false),timer=useRef()
  useEffect(()=>()=>clearTimeout(timer.current),[])
  return <div><Button onClick={()=>{setVisible(true);clearTimeout(timer.current);timer.current=setTimeout(()=>setVisible(false),3000)}}>{trigger}</Button><div role="status">{visible&&<p className="mm-alert">{message}</p>}</div></div>
}

