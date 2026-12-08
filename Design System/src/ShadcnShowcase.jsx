import React from 'react'
import { AttachmentDemo, ChartDemo, CodeBlockDemo, ComboboxDemo, DataTableDemo, DatePickerDemo, DirectionDemo, MessageScrollerDemo, QuestionnaireDemo, SidebarDemo, TraceDemo, TypographyDemo } from './ShadcnDemos'
import { toast } from 'sonner'
import {
  Search, Bell, Star, Plus, Check, ChevronRight, Mail, Trash2, Bold, Italic,
  Underline, Settings, House, Terminal, Info, CalendarDays, CircleUser,
  CircleAlert, CreditCard, LogOut, Minus, ArrowRight, Send, Paperclip,
} from 'lucide-react'

import { Button } from '@ds/components/ui/button'
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '@ds/components/ui/button-group'
import { Toggle } from '@ds/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@ds/components/ui/toggle-group'
import { Kbd, KbdGroup } from '@ds/components/ui/kbd'
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut } from '@ds/components/ui/dropdown-menu'

import { Input } from '@ds/components/ui/input'
import { Textarea } from '@ds/components/ui/textarea'
import { Label } from '@ds/components/ui/label'
import { Checkbox } from '@ds/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@ds/components/ui/radio-group'
import { Switch } from '@ds/components/ui/switch'
import { Slider } from '@ds/components/ui/slider'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@ds/components/ui/select'
import { NativeSelect, NativeSelectOption } from '@ds/components/ui/native-select'
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from '@ds/components/ui/input-otp'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupButton } from '@ds/components/ui/input-group'
import { Field, FieldLabel, FieldDescription } from '@ds/components/ui/field'
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@ds/components/ui/form'
import { Calendar } from '@ds/components/ui/calendar'
import { useForm } from 'react-hook-form'

import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@ds/components/ui/dialog'
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@ds/components/ui/alert-dialog'
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@ds/components/ui/sheet'
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from '@ds/components/ui/drawer'
import { Popover, PopoverTrigger, PopoverContent } from '@ds/components/ui/popover'
import { HoverCard, HoverCardTrigger, HoverCardContent } from '@ds/components/ui/hover-card'
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@ds/components/ui/tooltip'
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuCheckboxItem } from '@ds/components/ui/context-menu'
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandSeparator, CommandShortcut } from '@ds/components/ui/command'

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@ds/components/ui/accordion'
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '@ds/components/ui/breadcrumb'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext } from '@ds/components/ui/pagination'
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@ds/components/ui/navigation-menu'
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarSeparator, MenubarShortcut } from '@ds/components/ui/menubar'
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@ds/components/ui/collapsible'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@ds/components/ui/tabs'

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from '@ds/components/ui/card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption } from '@ds/components/ui/table'
import { Avatar, AvatarImage, AvatarFallback } from '@ds/components/ui/avatar'
import { Badge } from '@ds/components/ui/badge'
import { AspectRatio } from '@ds/components/ui/aspect-ratio'
import { Separator } from '@ds/components/ui/separator'
import { ScrollArea } from '@ds/components/ui/scroll-area'
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@ds/components/ui/resizable'
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@ds/components/ui/carousel'
import { Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemGroup } from '@ds/components/ui/item'
import { Marker, MarkerIcon, MarkerContent } from '@ds/components/ui/marker'
import { BubbleGroup, Bubble, BubbleContent } from '@ds/components/ui/bubble'
import { MessageGroup, Message, MessageAvatar, MessageContent } from '@ds/components/ui/message'

import { Progress } from '@ds/components/ui/progress'
import { Alert, AlertTitle, AlertDescription } from '@ds/components/ui/alert'
import { Skeleton } from '@ds/components/ui/skeleton'
import { Spinner } from '@ds/components/ui/spinner'
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia, EmptyContent } from '@ds/components/ui/empty'
import { Toaster } from '@ds/components/ui/sonner'

/* Protege a página: se um demo falhar, mostra um aviso no lugar sem derrubar o resto. */
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (this.state.error) return (
      <div className="flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-xs text-destructive">
        <CircleAlert className="size-4 shrink-0" /> Demo indisponível ({this.props.name})
      </div>
    )
    return this.props.children
  }
}

function Specimen({ name, children, wide }) {
  return (
    <div data-showcase={name} data-wide={wide || undefined} className="flex min-w-0 flex-col gap-3 rounded-lg border bg-card p-4 shadow-xs">
      <code className="text-[11px] tracking-tight text-muted-foreground">{name}</code>
      <ErrorBoundary name={name}>
        <div className="flex flex-1 flex-wrap items-center gap-3">{children}</div>
      </ErrorBoundary>
    </div>
  )
}

function Section({ id, title, items }) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4">
      <div className="flex items-baseline gap-3 border-b border-border pb-2">
        <h2 className="font-display text-xl font-semibold text-foreground">{title}</h2>
        <span className="text-xs text-muted-foreground">{items.length} componentes</span>
      </div>
      <div className="shadcn-grid">
        {items.map(([name, node, wide]) => <Specimen key={name} name={name} wide={wide}>{node}</Specimen>)}
      </div>
    </section>
  )
}

function FormDemo() {
  const form=useForm({defaultValues:{email:''}})
  const [submitted,setSubmitted]=React.useState('')
  return <Form {...form}><form noValidate className="w-full space-y-3" onSubmit={form.handleSubmit(({email})=>setSubmitted(email))}>
    <FormField control={form.control} name="email" rules={{required:'Informe seu e-mail.',pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:'Use um e-mail válido.'}}} render={({field})=><FormItem>
      <FormLabel>E-mail</FormLabel><FormControl><Input type="email" placeholder="mari@exemplo.com" {...field} onChange={event=>{setSubmitted('');field.onChange(event)}}/></FormControl>
      <FormDescription>Este exemplo valida os dados localmente.</FormDescription><FormMessage/>
    </FormItem>}/>
    <Button type="submit" size="sm">Validar e-mail</Button>{submitted&&<p role="status" className="text-sm">E-mail válido.</p>}
  </form></Form>
}

function PaginationDemo(){
  const [page,setPage]=React.useState(1)
  function navigate(next){return event=>{event.preventDefault();setPage(next)}}
  return <div className="w-full space-y-2"><Pagination aria-label="Páginas de projetos"><PaginationContent className="m-0 list-none flex-wrap p-0">
    <PaginationItem><PaginationPrevious href="#/shadcn" aria-label="Página anterior" aria-disabled={page===1} onClick={navigate(Math.max(1,page-1))}/></PaginationItem>
    {[1,2,3].map(number=><PaginationItem key={number}><PaginationLink href="#/shadcn" isActive={number===page} onClick={navigate(number)}>{number}</PaginationLink></PaginationItem>)}
    <PaginationItem><PaginationNext href="#/shadcn" aria-label="Próxima página" aria-disabled={page===3} onClick={navigate(Math.min(3,page+1))}/></PaginationItem>
  </PaginationContent></Pagination><p role="status" className="text-sm text-muted-foreground">Página {page} de 3</p></div>
}

function ContextMenuDemo(){
  const [grid,setGrid]=React.useState(true)
  return <ContextMenu><ContextMenuTrigger tabIndex={0} className={'flex h-20 w-full items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground '+(grid?'showcase-context-grid':'')}>Clique com o botão direito</ContextMenuTrigger>
    <ContextMenuContent><ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>Mostrar grade</ContextMenuCheckboxItem></ContextMenuContent>
  </ContextMenu>
}

function CalendarDemo() {
  const [date, setDate] = React.useState(new Date())
  return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border p-2" />
}

export default function ShadcnShowcase() {
  const [query,setQuery]=React.useState('')
  const acoes = [
    ['Button', <div className="flex flex-wrap gap-2"><Button>Primária</Button><Button variant="secondary">Secundária</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button variant="destructive">Excluir</Button></div>],
    ['ButtonGroup', <ButtonGroup><Button variant="outline">Anterior</Button><ButtonGroupSeparator /><Button variant="outline">Próximo</Button></ButtonGroup>],
    ['ButtonGroupText', <ButtonGroup><ButtonGroupText>https://</ButtonGroupText><Button variant="outline">marimou.com</Button></ButtonGroup>],
    ['Toggle', <div className="flex gap-2"><Toggle aria-label="Negrito"><Bold /></Toggle><Toggle aria-label="Itálico" defaultPressed><Italic /></Toggle></div>],
    ['ToggleGroup', <ToggleGroup type="multiple" variant="outline"><ToggleGroupItem value="b" aria-label="Negrito"><Bold /></ToggleGroupItem><ToggleGroupItem value="i" aria-label="Itálico"><Italic /></ToggleGroupItem><ToggleGroupItem value="u" aria-label="Sublinhado"><Underline /></ToggleGroupItem></ToggleGroup>],
    ['DropdownMenu', <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline">Abrir menu <ChevronRight /></Button></DropdownMenuTrigger><DropdownMenuContent align="start"><DropdownMenuLabel>Minha conta</DropdownMenuLabel><DropdownMenuSeparator /><DropdownMenuItem><CircleUser /> Perfil</DropdownMenuItem><DropdownMenuItem><CreditCard /> Cobrança</DropdownMenuItem><DropdownMenuItem><Settings /> Configurações<DropdownMenuShortcut>⌘S</DropdownMenuShortcut></DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem><LogOut /> Sair</DropdownMenuItem></DropdownMenuContent></DropdownMenu>],
    ['Kbd', <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>],
  ]

  const formularios = [
    ['Input', <div className="w-full space-y-1.5"><Label htmlFor="sc-in">Nome</Label><Input id="sc-in" placeholder="Mariana Moura" /></div>],
    ['Textarea', <Textarea placeholder="Conte um pouco do projeto…" className="w-full" />],
    ['Checkbox', <div className="flex items-center gap-2"><Checkbox id="sc-ck" defaultChecked /><Label htmlFor="sc-ck">Aceito os termos</Label></div>],
    ['RadioGroup', <RadioGroup defaultValue="a"><div className="flex items-center gap-2"><RadioGroupItem value="a" id="sc-r1" /><Label htmlFor="sc-r1">Opção A</Label></div><div className="flex items-center gap-2"><RadioGroupItem value="b" id="sc-r2" /><Label htmlFor="sc-r2">Opção B</Label></div></RadioGroup>],
    ['Switch', <div className="flex items-center gap-2"><Switch id="sc-sw" defaultChecked /><Label htmlFor="sc-sw">Notificações</Label></div>],
    ['Slider', <Slider defaultValue={[60]} max={100} step={1} className="w-full" />],
    ['Select', <Select><SelectTrigger className="w-full"><SelectValue placeholder="Escolha uma disciplina" /></SelectTrigger><SelectContent><SelectGroup><SelectLabel>Disciplinas</SelectLabel><SelectItem value="ux">UX Design</SelectItem><SelectItem value="ui">UI Design</SelectItem><SelectItem value="research">Pesquisa</SelectItem></SelectGroup></SelectContent></Select>],
    ['NativeSelect', <NativeSelect defaultValue="ui"><NativeSelectOption value="ux">UX Design</NativeSelectOption><NativeSelectOption value="ui">UI Design</NativeSelectOption></NativeSelect>],
    ['InputOTP', <InputOTP maxLength={4}><InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /></InputOTPGroup><InputOTPSeparator /><InputOTPGroup><InputOTPSlot index={2} /><InputOTPSlot index={3} /></InputOTPGroup></InputOTP>],
    ['InputGroup', <InputGroup><InputGroupAddon><Search /></InputGroupAddon><InputGroupInput placeholder="Buscar projetos…" /><InputGroupAddon align="inline-end"><InputGroupButton>Ir</InputGroupButton></InputGroupAddon></InputGroup>],
    ['Field', <Field><FieldLabel htmlFor="sc-fl">Site</FieldLabel><Input id="sc-fl" placeholder="marimou.com" /><FieldDescription>Endereço público do portfólio.</FieldDescription></Field>],
    ['Label', <div className="space-y-2"><Label htmlFor="demo-label">Título do case</Label><Input id="demo-label" placeholder="Escreva um título" /></div>],
    ['Combobox', <ComboboxDemo/>],
    ['Date Picker', <DatePickerDemo/>],
    ['Questionnaire', <QuestionnaireDemo/>, true],
    ['Form', <FormDemo />],
    ['Calendar', <CalendarDemo />, true],
  ]

  const overlays = [
    ['Dialog', <Dialog><DialogTrigger asChild><Button variant="outline">Abrir diálogo</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Editar perfil</DialogTitle><DialogDescription>Ajuste suas informações e salve.</DialogDescription></DialogHeader><div className="grid gap-2"><Label htmlFor="sc-d">Nome</Label><Input id="sc-d" defaultValue="Mariana" /></div><DialogFooter><DialogClose asChild><Button variant="outline">Cancelar</Button></DialogClose><DialogClose asChild><Button onClick={()=>toast.success('Perfil de exemplo atualizado')}>Salvar</Button></DialogClose></DialogFooter></DialogContent></Dialog>],
    ['AlertDialog', <AlertDialog><AlertDialogTrigger asChild><Button variant="destructive">Excluir</Button></AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Tem certeza?</AlertDialogTitle><AlertDialogDescription>Esta ação não pode ser desfeita.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction>Excluir</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>],
    ['Sheet', <Sheet><SheetTrigger asChild><Button variant="outline">Abrir painel</Button></SheetTrigger><SheetContent><SheetHeader><SheetTitle>Filtros</SheetTitle><SheetDescription>Refine a coleção de projetos.</SheetDescription></SheetHeader></SheetContent></Sheet>],
    ['Drawer', <Drawer><DrawerTrigger asChild><Button variant="outline">Abrir gaveta</Button></DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Resumo</DrawerTitle><DrawerDescription>Detalhes do projeto selecionado.</DrawerDescription></DrawerHeader><DrawerFooter><DrawerClose asChild><Button variant="outline">Fechar</Button></DrawerClose></DrawerFooter></DrawerContent></Drawer>],
    ['Popover', <Popover><PopoverTrigger asChild><Button variant="outline">Popover</Button></PopoverTrigger><PopoverContent className="space-y-1"><p className="text-sm font-medium">Dimensões</p><p className="text-xs text-muted-foreground">Defina largura e altura do bloco.</p></PopoverContent></Popover>],
    ['HoverCard', <HoverCard><HoverCardTrigger asChild><Button variant="link">@marimou</Button></HoverCardTrigger><HoverCardContent className="text-sm">Designer de produto · portfólio Mari Mou.</HoverCardContent></HoverCard>],
    ['Tooltip', <Tooltip><TooltipTrigger asChild><Button variant="outline">Passe o mouse</Button></TooltipTrigger><TooltipContent>Dica temada com --mm-*</TooltipContent></Tooltip>],
    ['ContextMenu', <ContextMenuDemo/>, true],
    ['Command', <Command className="w-full max-w-sm rounded-lg border shadow-md"><CommandInput placeholder="Digite um comando…" /><CommandList><CommandEmpty>Nenhum resultado.</CommandEmpty><CommandGroup heading="Sugestões"><CommandItem><Search /> Buscar<CommandShortcut>⌘F</CommandShortcut></CommandItem><CommandItem><Settings /> Configurações</CommandItem></CommandGroup><CommandSeparator /><CommandGroup heading="Conta"><CommandItem><CircleUser /> Perfil</CommandItem></CommandGroup></CommandList></Command>, true],
  ]

  const navegacao = [
    ['Tabs', <Tabs defaultValue="conta" className="w-full"><TabsList><TabsTrigger value="conta">Conta</TabsTrigger><TabsTrigger value="senha">Senha</TabsTrigger></TabsList><TabsContent value="conta" className="text-sm text-muted-foreground">Dados da conta.</TabsContent><TabsContent value="senha" className="text-sm text-muted-foreground">Trocar senha.</TabsContent></Tabs>],
    ['Breadcrumb', <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#/">Início</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbLink href="#/shadcn">shadcn</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Navegação</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>],
    ['Pagination', <PaginationDemo/>],
    ['NavigationMenu', <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href="#/">Início</NavigationMenuLink></NavigationMenuItem><NavigationMenuItem><NavigationMenuLink href="#/todos">Catálogo</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>],
    ['Menubar', <Menubar><MenubarMenu><MenubarTrigger>Arquivo</MenubarTrigger><MenubarContent><MenubarItem>Novo<MenubarShortcut>⌘N</MenubarShortcut></MenubarItem><MenubarSeparator /><MenubarItem>Imprimir</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>Editar</MenubarTrigger><MenubarContent><MenubarItem>Desfazer</MenubarItem></MenubarContent></MenubarMenu></Menubar>],
    ['Accordion', <Accordion type="single" collapsible className="w-full"><AccordionItem value="a"><AccordionTrigger>O que é o Design System?</AccordionTrigger><AccordionContent>Uma coleção de componentes e tokens reutilizáveis.</AccordionContent></AccordionItem><AccordionItem value="b"><AccordionTrigger>É acessível?</AccordionTrigger><AccordionContent>Sim, segue práticas de WCAG.</AccordionContent></AccordionItem></Accordion>],
    ['Collapsible', <Collapsible className="w-full space-y-2"><CollapsibleTrigger asChild><Button variant="outline" size="sm">Ver detalhes <ChevronRight /></Button></CollapsibleTrigger><CollapsibleContent className="rounded-md border p-3 text-sm text-muted-foreground">Conteúdo que expande e recolhe.</CollapsibleContent></Collapsible>],
    ['Sidebar', <SidebarDemo/>, true],
    ['Direction', <DirectionDemo/>],
  ]

  const dados = [
    ['Card', <Card className="w-full"><CardHeader><CardTitle>Projeto Sicredi</CardTitle><CardDescription>Redesign do app</CardDescription><CardAction><Button size="icon-sm" variant="ghost"><Star /></Button></CardAction></CardHeader><CardContent className="text-sm text-muted-foreground">Fluxo de abertura de conta repensado.</CardContent><CardFooter><Button size="sm" variant="outline">Abrir case</Button></CardFooter></Card>],
    ['Table', <Table><TableCaption>Projetos recentes</TableCaption><TableHeader><TableRow><TableHead>Projeto</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Sicredi</TableCell><TableCell><Badge>Ativo</Badge></TableCell></TableRow><TableRow><TableCell>Portfólio</TableCell><TableCell><Badge variant="secondary">Rascunho</Badge></TableCell></TableRow></TableBody></Table>, true],
    ['Badge', <div className="flex flex-wrap gap-2"><Badge>Padrão</Badge><Badge variant="secondary">Secundária</Badge><Badge variant="outline">Outline</Badge><Badge variant="destructive">Erro</Badge></div>],
    ['Avatar', <div className="flex -space-x-2"><Avatar><AvatarImage src="" alt="" /><AvatarFallback>MM</AvatarFallback></Avatar><Avatar><AvatarFallback>JS</AvatarFallback></Avatar><Avatar size="lg"><AvatarFallback>AB</AvatarFallback></Avatar></div>],
    ['AspectRatio', <div className="w-full max-w-[200px]"><AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">16 / 9</AspectRatio></div>],
    ['Separator', <div className="w-full space-y-2 text-sm"><p>Acima</p><Separator /><p>Abaixo</p></div>],
    ['ScrollArea', <ScrollArea className="h-28 w-full rounded-md border p-3"><div className="space-y-2 text-sm">{Array.from({ length: 10 }).map((_, i) => <p key={i}>Linha {i + 1}</p>)}</div></ScrollArea>],
    ['Resizable', <ResizablePanelGroup orientation="horizontal" className="h-28 w-full rounded-lg border"><ResizablePanel defaultSize="50%" minSize="20%"><div className="flex h-full items-center justify-center text-sm">Um</div></ResizablePanel><ResizableHandle withHandle /><ResizablePanel defaultSize="50%" minSize="20%"><div className="flex h-full items-center justify-center text-sm">Dois</div></ResizablePanel></ResizablePanelGroup>, true],
    ['Carousel', <Carousel className="mx-auto w-full max-w-[220px]"><CarouselContent>{[1, 2, 3].map(n => <CarouselItem key={n}><Card><CardContent className="flex aspect-square items-center justify-center p-6 text-3xl font-semibold">{n}</CardContent></Card></CarouselItem>)}</CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>],
    ['Item', <ItemGroup className="w-full gap-2"><Item variant="outline"><ItemMedia><Avatar size="sm"><AvatarFallback>MM</AvatarFallback></Avatar></ItemMedia><ItemContent><ItemTitle>Mariana Moura</ItemTitle><ItemDescription>Product Designer</ItemDescription></ItemContent><ItemActions><Button size="sm" variant="ghost">Ver</Button></ItemActions></Item></ItemGroup>],
    ['Marker', <div className="w-full space-y-2"><Marker><MarkerIcon><Check /></MarkerIcon><MarkerContent>Entrega concluída</MarkerContent></Marker><Marker variant="separator"><MarkerContent>Hoje</MarkerContent></Marker></div>],
    ['Bubble', <BubbleGroup className="w-full"><Bubble><BubbleContent>Oi! Vamos revisar o fluxo?</BubbleContent></Bubble><Bubble variant="secondary" align="end"><BubbleContent>Bora 👋</BubbleContent></Bubble></BubbleGroup>],
    ['Message', <MessageGroup className="w-full"><Message><MessageAvatar><Avatar size="sm"><AvatarFallback>MM</AvatarFallback></Avatar></MessageAvatar><MessageContent><Bubble variant="muted"><BubbleContent>Mensagem recebida no chat.</BubbleContent></Bubble></MessageContent></Message></MessageGroup>],
    ['Message Scroller', <MessageScrollerDemo/>, true],
    ['Attachment', <AttachmentDemo/>],
    ['Chart', <ChartDemo/>, true],
    ['Data Table', <DataTableDemo/>, true],
    ['Code Block', <CodeBlockDemo/>, true],
    ['Trace', <TraceDemo/>],
    ['Typography', <TypographyDemo/>],
  ]

  const feedback = [
    ['Alert', <Alert className="w-full"><Terminal /><AlertTitle>Tudo certo</AlertTitle><AlertDescription>Componentes temados com os tokens --mm-*.</AlertDescription></Alert>, true],
    ['Alert destrutivo', <Alert variant="destructive" className="w-full"><CircleAlert /><AlertTitle>Atenção</AlertTitle><AlertDescription>Algo precisa da sua revisão.</AlertDescription></Alert>, true],
    ['Progress', <Progress value={62} className="w-full" />],
    ['Skeleton', <div className="flex w-full items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-3/4" /><Skeleton className="h-3 w-1/2" /></div></div>],
    ['Spinner', <div className="flex items-center gap-2 text-sm text-muted-foreground"><Spinner /> Carregando…</div>],
    ['Empty', <Empty className="w-full border"><EmptyHeader><EmptyMedia variant="icon"><Search /></EmptyMedia><EmptyTitle>Nada por aqui</EmptyTitle><EmptyDescription>Nenhum projeto encontrado.</EmptyDescription></EmptyHeader><EmptyContent><Button size="sm">Criar projeto</Button></EmptyContent></Empty>, true],
    ['Toast', <Button variant="outline" onClick={() => toast('Projeto salvo', { description: 'Suas alterações foram aplicadas.' })}>Mostrar toast</Button>],
  ]

  const sections = [
    ['sc-acoes', 'Ações', acoes],
    ['sc-formularios', 'Formulários', formularios],
    ['sc-overlays', 'Overlays', overlays],
    ['sc-navegacao', 'Navegação', navegacao],
    ['sc-dados', 'Dados', dados],
    ['sc-feedback', 'Feedback', feedback],
  ]

  const filtered=sections.map(([id,title,items])=>[id,title,items.filter(([name])=>name.toLowerCase().replace(/\s/g,'').includes(query.trim().toLowerCase().replace(/\s/g,'')))]).filter(([, ,items])=>items.length)
  return (
    <TooltipProvider>
      <div className="space-y-10">
        <header className="space-y-3">
          <h1 className="font-display text-3xl font-semibold text-foreground">Componentes shadcn</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">Biblioteca de referência com os tokens da Mari Mou nos temas claro e escuro.</p>
          <div className="max-w-sm space-y-1.5"><Label htmlFor="buscar-shadcn">Buscar componente</Label><Input id="buscar-shadcn" type="search" placeholder="Ex.: Date Picker" value={query} onChange={event=>setQuery(event.target.value)}/></div>
          <nav className="flex flex-wrap gap-2">
            {filtered.map(([id, title]) => (
              <a key={id} href="#/shadcn" onClick={e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground">
                {title}
              </a>
            ))}
          </nav>
        </header>
        {filtered.map(([id, title, items]) => <Section key={id} id={id} title={title} items={items} />)}
        {!filtered.length&&<p role="status" className="text-sm text-muted-foreground">Nenhum componente encontrado.</p>}
        <Toaster theme={document.documentElement.dataset.theme}/>
      </div>
    </TooltipProvider>
  )
}