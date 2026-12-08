import React, { useState } from 'react'
import { ArrowDownUp, CalendarDays, FileText, Search } from 'lucide-react'
import { flexRender, getCoreRowModel, getFilteredRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table'
import { ptBR } from 'date-fns/locale'
import { Button } from '@ds/components/ui/button'
import { Input } from '@ds/components/ui/input'
import { Calendar } from '@ds/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@ds/components/ui/popover'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@ds/components/ui/table'
import { Attachment, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription } from '@ds/components/ui/attachment'
import { Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem, ComboboxEmpty } from '@ds/components/ui/combobox'
import { DirectionProvider } from '@ds/components/ui/direction'
import { Badge } from '@ds/components/ui/badge'
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@ds/components/ui/sidebar'
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton } from '@ds/components/ui/message-scroller'
import { Bubble, BubbleContent } from '@ds/components/ui/bubble'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@ds/components/ui/chart'
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { CodeBlock, CodeBlockHeader, CodeBlockTitle, CodeBlockActions, CodeBlockCopyButton, CodeBlockContent } from '@ds/components/ui/code-block'
import { Trace, TraceLine, TraceIcon, TraceTitle, TraceCollapsible, TraceCollapsibleTrigger, TraceCollapsibleContent } from '@ds/components/ui/trace'
import { Questionnaire, QuestionnaireItem, QuestionnaireTitle, QuestionnaireChoices, QuestionnaireChoice, QuestionnaireProgress, QuestionnaireActions, QuestionnaireError, QuestionnaireSubmit } from '@ds/components/ui/questionnaire'

export function AttachmentDemo() {
  return <Attachment><AttachmentMedia><FileText/></AttachmentMedia><AttachmentContent><AttachmentTitle>brief-do-projeto.pdf</AttachmentTitle><AttachmentDescription>PDF · 240 KB</AttachmentDescription></AttachmentContent></Attachment>
}

const disciplines=['Design de produto','Direção de arte','Pesquisa']
export function ComboboxDemo() {
  return <Combobox items={disciplines}><ComboboxInput aria-label="Disciplina do projeto" placeholder="Busque uma disciplina"/><ComboboxContent><ComboboxEmpty>Nenhuma disciplina encontrada.</ComboboxEmpty><ComboboxList>{item=><ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList></ComboboxContent></Combobox>
}

export function DatePickerDemo() {
  const [date,setDate]=useState()
  const [open,setOpen]=useState(false)
  return <Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild><Button variant="outline"><CalendarDays/>{date?new Intl.DateTimeFormat('pt-BR',{dateStyle:'long'}).format(date):'Selecionar data'}</Button></PopoverTrigger>
    <PopoverContent align="start" className="w-auto p-0"><Calendar mode="single" locale={ptBR} selected={date} onSelect={value=>{setDate(value);setOpen(false)}}/></PopoverContent>
  </Popover>
}

export function DirectionDemo() {
  const [dir,setDir]=useState('ltr')
  return <div className="w-full space-y-3"><Button variant="outline" size="sm" onClick={()=>setDir(dir==='ltr'?'rtl':'ltr')}>{dir==='ltr'?'Mostrar RTL':'Mostrar LTR'}</Button>
    <DirectionProvider dir={dir}><div dir={dir} className="flex justify-between rounded-md bg-muted p-3 text-sm"><span>Início</span><Badge>Fim</Badge></div></DirectionProvider></div>
}

export function SidebarDemo() {
  const [active,setActive]=useState('Projetos')
  return <SidebarProvider className="min-h-0 overflow-hidden rounded-lg border" style={{'--sidebar-width':'min(42%, 12rem)'}}>
    <Sidebar collapsible="none" className="shrink-0 border-e"><SidebarContent><SidebarGroup><SidebarGroupLabel>Portfólio</SidebarGroupLabel><SidebarMenu>
      {['Projetos','Sobre','Contato'].map(item=><SidebarMenuItem key={item}><SidebarMenuButton isActive={active===item} onClick={()=>setActive(item)}>{item}</SidebarMenuButton></SidebarMenuItem>)}
    </SidebarMenu></SidebarGroup></SidebarContent></Sidebar><div className="min-w-0 flex-1 p-4 text-sm" aria-live="polite">{active}</div>
  </SidebarProvider>
}

export function MessageScrollerDemo() {
  const [messages,setMessages]=useState(['Vamos revisar a navegação?','Sim. Podemos começar pela lista de projetos.','Incluí as opções de filtro.','Vou testar o fluxo no celular.'])
  return <div className="w-full space-y-2"><div className="h-44 overflow-hidden rounded-lg border">
    <MessageScrollerProvider><MessageScroller><MessageScrollerViewport aria-label="Conversa de exemplo" tabIndex={0}>
      <MessageScrollerContent className="gap-3 p-3">{messages.map((msg,i)=><MessageScrollerItem key={i}><Bubble align={i%2?'end':'start'} variant={i%2?'secondary':'muted'}><BubbleContent>{msg}</BubbleContent></Bubble></MessageScrollerItem>)}</MessageScrollerContent>
    </MessageScrollerViewport><MessageScrollerButton aria-label="Ir para o fim da conversa"/></MessageScroller></MessageScrollerProvider>
    </div><Button size="sm" variant="outline" onClick={()=>setMessages([...messages,'Atualização '+(messages.length-3)+' do projeto.'])}>Adicionar mensagem</Button></div>
}

const data=[{project:'Sicredi',stage:'Publicado'},{project:'Portfólio',stage:'Em revisão'},{project:'Estudo de interface',stage:'Rascunho'}]
const columns=[{accessorKey:'project',header:({column})=><Button variant="ghost" size="sm" onClick={()=>column.toggleSorting(column.getIsSorted()==='asc')}>Projeto <ArrowDownUp/></Button>},{accessorKey:'stage',header:'Status'}]
export function DataTableDemo() {
  const [sorting,setSorting]=useState([])
  const [filter,setFilter]=useState('')
  const table=useReactTable({data,columns,state:{sorting,globalFilter:filter},onSortingChange:setSorting,onGlobalFilterChange:setFilter,getCoreRowModel:getCoreRowModel(),getFilteredRowModel:getFilteredRowModel(),getSortedRowModel:getSortedRowModel()})
  return <div className="w-full space-y-3"><Input aria-label="Filtrar tabela de projetos" placeholder="Filtrar projetos..." value={filter} onChange={e=>setFilter(e.target.value)}/>
    <div className="overflow-hidden rounded-lg border"><Table><TableHeader>{table.getHeaderGroups().map(group=><TableRow key={group.id}>{group.headers.map(header=><TableHead key={header.id} aria-sort={header.column.getIsSorted()==='asc'?'ascending':header.column.getIsSorted()==='desc'?'descending':undefined}>{flexRender(header.column.columnDef.header,header.getContext())}</TableHead>)}</TableRow>)}</TableHeader><TableBody>
      {table.getRowModel().rows.map(row=><TableRow key={row.id}>{row.getVisibleCells().map(cell=><TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell,cell.getContext())}</TableCell>)}</TableRow>)}
      {!table.getRowModel().rows.length&&<TableRow><TableCell colSpan={2}>Nenhum projeto encontrado.</TableCell></TableRow>}
    </TableBody></Table></div></div>
}

const chartConfig={views:{label:'Visitas',color:'var(--chart-1)'}}
const chartData=[{month:'Ago',views:18},{month:'Set',views:25},{month:'Out',views:23},{month:'Nov',views:34}]
export function ChartDemo() {
  return <div className="w-full min-w-0"><p className="mb-2 text-sm text-muted-foreground">Visitas de exemplo</p><ChartContainer config={chartConfig} className="h-44 w-full"><BarChart accessibilityLayer data={chartData}><CartesianGrid vertical={false}/><XAxis dataKey="month" tickLine={false} axisLine={false}/><ChartTooltip content={<ChartTooltipContent/>}/><Bar dataKey="views" fill="var(--color-views)" radius={5} isAnimationActive={false}/></BarChart></ChartContainer></div>
}

const sampleCode='const projeto = "Mari Mou"\nconsole.log(projeto)'
export function CodeBlockDemo() {
  return <CodeBlock><CodeBlockHeader><CodeBlockTitle>projeto.js</CodeBlockTitle><CodeBlockActions><CodeBlockCopyButton value={sampleCode} aria-label="Copiar código de exemplo"/></CodeBlockActions></CodeBlockHeader><CodeBlockContent>{sampleCode}</CodeBlockContent></CodeBlock>
}

export function TraceDemo() {
  return <Trace><TraceCollapsible><TraceCollapsibleTrigger><TraceLine><TraceIcon><Search/></TraceIcon><TraceTitle>Pesquisa de referências</TraceTitle></TraceLine></TraceCollapsibleTrigger><TraceCollapsibleContent><p className="p-3 text-sm text-muted-foreground">Três referências foram adicionadas ao projeto.</p></TraceCollapsibleContent></TraceCollapsible></Trace>
}

const questions=[{name:'focus',required:true,choices:[{value:'research',label:'Pesquisa'},{value:'interface',label:'Interface'}]}]
export function QuestionnaireDemo() {
  const [answer,setAnswer]=useState('')
  return <div className="w-full"><Questionnaire items={questions} onSubmit={event=>{event.preventDefault();setAnswer(new FormData(event.currentTarget).get('focus')==='research'?'Pesquisa':'Interface')}}>
    <QuestionnaireProgress/><QuestionnaireItem name="focus" required><QuestionnaireTitle>Qual é o foco do projeto?</QuestionnaireTitle><QuestionnaireChoices>
      {questions[0].choices.map(({value,label})=><QuestionnaireChoice key={value} value={value}>{label}</QuestionnaireChoice>)}
    </QuestionnaireChoices><QuestionnaireError/></QuestionnaireItem><QuestionnaireActions><QuestionnaireSubmit>Registrar resposta</QuestionnaireSubmit></QuestionnaireActions>
  </Questionnaire>{answer&&<p className="mt-3 text-sm" role="status">Foco selecionado: {answer}.</p>}</div>
}

export function TypographyDemo() {
  return <div className="space-y-2"><h3 className="font-display text-2xl font-semibold">Ideias que ganham forma</h3><p className="font-sans text-base text-foreground">Texto principal em Inter.</p><p className="text-sm text-muted-foreground">Informação de apoio.</p></div>
}

