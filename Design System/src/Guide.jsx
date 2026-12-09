import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Button, Input, Select } from './components'
import { Search } from 'lucide-react'
import { components, foundations, groups, groupName, normalize } from './catalog'
import { Foundations, TokenDownload } from './Foundations'

const foundationOrder = ['cores', 'tipografia', 'espacamento', 'forma', 'escalas', 'movimento', 'icones', 'inventario']
const tokens = foundationOrder.map(id => {
  const [name, , desc] = foundations.find(row => row[1] === id)
  return [id, name, 'fundamentos', desc]
})

const categoryIds = groups.slice(2).filter(([id]) => id !== 'nutbook').map(([id]) => id)
const collator = new Intl.Collator('pt-BR', { sensitivity: 'base' })

const items = [
  ...tokens,
  ...categoryIds.slice(1).flatMap(catId =>
    components
      .filter(row => row[2] === catId)
      .sort((a, b) => collator.compare(a[1], b[1]))
  ),
]

function scrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

export function scrollToEntry(id, instant = false) {
  const el = document.getElementById('guide-' + id)
  if (!el) return false
  el.scrollIntoView({ block: 'start', behavior: instant ? 'auto' : scrollBehavior() })
  return true
}

export function scrollToCategory(catId, instant = false) {
  if (catId === 'todos') {
    window.scrollTo({ top: 0, behavior: instant ? 'auto' : scrollBehavior() })
    return true
  }
  const first = items.find(row => row[2] === catId)
  if (!first) return false
  return scrollToEntry(first[0], instant)
}

export function GroupHeading({ activeGroup, query, setQuery, onSelectCategory }) {
  return (
    <section className="guide-heading">
      <div className="wide">
        <h1>Design System Mari Mou</h1>
        <p>Explore os fundamentos e todos os componentes do portfólio em uma única página contínua.</p>
        <div className="guide-search">
          <Input
            className="guide-query"
            leading={<Search size={18} />}
            type="search"
            value={query}
            aria-label="Buscar no catálogo"
            placeholder="Buscar componente ou fundamento"
            onChange={e => setQuery(e.target.value)}
          />
          <Select
            className="guide-group"
            aria-label="Ir para categoria"
            value={activeGroup || 'todos'}
            onValueChange={value => onSelectCategory(value)}
            options={groups.slice(1).filter(([id]) => id !== 'nutbook').map(([value, label]) => ({ value, label }))}
          />
        </div>
      </div>
    </section>
  )
}

export function Guide({ group, target, scrollTick, query, onNotice, Detail, clear, onActiveGroupChange }) {
  const visible = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return items
    return items.filter(([id, title, g, desc]) =>
      normalize([id, title, desc, g, groupName(g) || ''].join(' ')).includes(q)
    )
  }, [query])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const catId of categoryIds) map.set(catId, [])
    for (const row of visible) {
      map.get(row[2])?.push(row)
    }
    return categoryIds
      .map(catId => [catId, groupName(catId), map.get(catId) || []])
      .filter(([, , rows]) => rows.length > 0)
  }, [visible])

  const content = useRef(null)
  const menu = useRef(null)
  const [active, setActive] = useState('')
  const initialMount = useRef(true)
  const scrollLockRef = useRef({ active: false, timer: 0 })

  function lockScrollSpy(nextId, nextGroup) {
    clearTimeout(scrollLockRef.current.timer)
    scrollLockRef.current.active = true
    if (nextId) setActive(nextId)
    if (nextGroup) onActiveGroupChange?.(nextGroup)
    const release = () => {
      clearTimeout(scrollLockRef.current.timer)
      scrollLockRef.current.active = false
      window.removeEventListener('scrollend', release)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchstart', release)
    }
    window.addEventListener('scrollend', release, { once: true })
    window.addEventListener('wheel', release, { once: true, passive: true })
    window.addEventListener('touchstart', release, { once: true, passive: true })
    scrollLockRef.current.timer = setTimeout(release, 2500)
  }

  useLayoutEffect(() => {
    const instant = initialMount.current
    initialMount.current = false
    if (target) {
      const found = items.find(row => row[0] === target)
      if (!instant) lockScrollSpy(target, found?.[2] || group)
      scrollToEntry(target, instant)
    } else if (group && group !== 'todos') {
      const first = items.find(row => row[2] === group)
      if (!instant && first) lockScrollSpy(first[0], group)
      scrollToCategory(group, instant)
    } else if (!instant) {
      lockScrollSpy(items[0]?.[0] || '', 'todos')
      scrollToCategory('todos', false)
    }
  }, [target, group, scrollTick])

  useEffect(() => {
    const root = content.current
    if (!root) return
    const sections = Array.from(root.children)
    let frame = 0
    function measure() {
      if (scrollLockRef.current.active) return
      const offset = parseFloat(getComputedStyle(sections[0] || root).scrollMarginTop) || 0
      let current = sections[0]
      for (const el of sections) {
        if (el.getBoundingClientRect().top > offset + 8) break
        current = el
      }
      const nextId = current?.dataset.id || ''
      const nextGroup = current?.dataset.group || 'todos'
      setActive(nextId)
      if (window.scrollY < 40 && !target && group === 'todos') {
        onActiveGroupChange?.('todos')
      } else {
        onActiveGroupChange?.(nextGroup)
      }
    }
    function update() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    const observer = new ResizeObserver(update)
    observer.observe(root)
    measure()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [visible, onActiveGroupChange, target, group])

  const activeGroup = useMemo(() => {
    const found = visible.find(row => row[0] === active)
    return found?.[2] || ''
  }, [visible, active])

  function handleItemClick(e, catId, itemId) {
    e.preventDefault()
    const nextHash = '#/' + catId + '/' + itemId
    if (location.hash !== nextHash) history.replaceState(history.state, '', nextHash)
    lockScrollSpy(itemId, catId)
    scrollToEntry(itemId, false)
  }

  function handleCategoryClick(e, catId) {
    e.preventDefault()
    const nextHash = '#/' + catId
    if (location.hash !== nextHash) history.replaceState(history.state, '', nextHash)
    const first = visible.find(row => row[2] === catId)
    lockScrollSpy(first?.[0] || '', catId)
    scrollToCategory(catId, false)
  }

  function chooseMobile(itemId) {
    const found = visible.find(row => row[0] === itemId)
    if (!found) return
    const nextHash = '#/' + found[2] + '/' + itemId
    if (location.hash !== nextHash) history.replaceState(history.state, '', nextHash)
    lockScrollSpy(itemId, found[2])
    scrollToEntry(itemId, false)
  }

  return (
    <div className="guide-layout">
      <aside className="guide-rail">
        <p>Categorias</p>
        <nav ref={menu} aria-label="Índice por categorias">
          {grouped.map(([catId, catTitle, rows]) => (
            <div key={catId} className="guide-rail-group" data-active={catId === activeGroup ? 'true' : undefined}>
              <a
                href={'#/' + catId}
                className="guide-rail-cat"
                onClick={e => handleCategoryClick(e, catId)}
              >
                {catTitle}
              </a>
              <div className="guide-rail-items">
                {rows.map(([id, title]) => (
                  <a
                    key={id}
                    href={'#/' + catId + '/' + id}
                    aria-current={id === active ? 'location' : undefined}
                    onClick={e => handleItemClick(e, catId, id)}
                  >
                    {title}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <Select
          className="guide-mobile-index"
          aria-label="Ir para a seção"
          value={visible.some(([id]) => id === active) ? active : visible[0]?.[0] || ''}
          disabled={!visible.length}
          placeholder="Ir para a seção"
          onValueChange={chooseMobile}
          options={visible.map(([value, label, g]) => ({ value, label: groupName(g) + ' · ' + label }))}
        />
        <TokenDownload />
      </aside>

      <div ref={content} className="guide-stream">
        {visible.map(row => (
          <section
            key={row[0]}
            id={'guide-' + row[0]}
            data-id={row[0]}
            data-group={row[2]}
            aria-label={row[1]}
            className="guide-entry"
          >
            {row[2] === 'fundamentos'
              ? <Foundations section={row[0]} onNotice={onNotice} />
              : <Detail item={row} onNotice={onNotice} />}
          </section>
        ))}
      </div>

      {!visible.length && (
        <div className="empty">
          <h2>Nenhum item encontrado</h2>
          <Button variant="secondary" onClick={clear}>Limpar busca</Button>
        </div>
      )}
    </div>
  )
}
