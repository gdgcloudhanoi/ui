"use client"

import * as React from "react"
import { Combobox } from "@base-ui/react/combobox"
import { CheckIcon, PlusIcon, TagsIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { Spinner } from "@/components/ui/spinner"
import { foldText, sameTitle } from "@/components/ui/tag-picker-search"
import { useFormReset } from "@/hooks/use-form-reset"

type Tag = { slug: string; title: string }

/** The list entry that creates a tag. No slug holds a NUL. */
const CREATE = "\u0000create"

type TagPickerProps<T extends Tag> = {
  tags: readonly T[]
  /** Slugs of the chosen tags. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /**
   * Offers to create a tag from the search text. Resolve with the new tag, which
   * gets chosen, or with `{ error }`. Throwing shows `createErrorText`.
   */
  onCreate?: (title: string) => Promise<T | { error: string }>
  /** Submits one field per chosen slug with the surrounding form. */
  name?: string
  form?: string
  disabled?: boolean
  /** Only an icon with a count, for toolbars. */
  iconOnly?: boolean
  /** The chosen tags as removable chips. Default on, except with `iconOnly`. */
  showSelected?: boolean
  label?: string
  searchPlaceholder?: string
  emptyText?: string
  selectedLabel?: string
  createText?: (title: string) => string
  creatingText?: string
  createErrorText?: string
  removeText?: (title: string) => string
  addedText?: (title: string) => string
  removedText?: (title: string) => string
  id?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean
  className?: string
}

function TagPicker<T extends Tag = Tag>({
  tags,
  value: valueProp,
  defaultValue,
  onValueChange,
  onCreate,
  name,
  form,
  disabled,
  iconOnly,
  showSelected = !iconOnly,
  label = "Gắn thẻ",
  searchPlaceholder = "Tìm thẻ",
  emptyText = "Không có thẻ phù hợp.",
  selectedLabel = "Thẻ đã chọn",
  createText = (title) => `Tạo thẻ "${title}"`,
  creatingText = "Đang tạo thẻ",
  createErrorText = "Không tạo được thẻ.",
  removeText = (title) => `Bỏ thẻ ${title}`,
  addedText = (title) => `Đã thêm thẻ ${title}`,
  removedText = (title) => `Đã bỏ thẻ ${title}`,
  id,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  className,
}: TagPickerProps<T>) {
  const [state, setState] = React.useState(defaultValue ?? [])
  const value = valueProp ?? state
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState<string>()
  const [message, setMessage] = React.useState("")
  // Tags made here, until the app passes them back in `tags`.
  const [created, setCreated] = React.useState<T[]>([])
  const rootRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  // A creation ends after later renders, and must add to what is chosen then.
  const latest = React.useRef(value)
  const resets = React.useRef(0)
  // Unlike `pending`, known within the event that starts a creation.
  const creating = React.useRef(false)
  React.useLayoutEffect(() => {
    latest.current = value
  })

  useFormReset(rootRef, () => {
    resets.current += 1
    setState(defaultValue ?? [])
    setError(undefined)
    setMessage("")
  })

  const titles = new Map<string, string>(
    [...created, ...tags].map((tag) => [tag.slug, tag.title])
  )
  const titleOf = (slug: string) => titles.get(slug) ?? slug
  const title = query.trim().replace(/\s+/g, " ")
  const canCreate =
    onCreate !== undefined &&
    title !== "" &&
    ![...titles.values()].some((other) => sameTitle(other, title))
  const items = canCreate ? [...titles.keys(), CREATE] : [...titles.keys()]

  function commit(next: string[]) {
    latest.current = next
    setState(next)
    onValueChange?.(next)
  }

  async function create(newTitle: string) {
    if (!onCreate || creating.current) return
    creating.current = true
    const startedAt = resets.current
    setPending(true)
    setError(undefined)
    let failure: string | undefined
    try {
      const result = await onCreate(newTitle)
      if ("error" in result) {
        failure = result.error
      } else {
        setCreated((other) => [...other, result])
        // A reset while this ran wins over the choice.
        if (resets.current === startedAt) {
          if (!latest.current.includes(result.slug)) {
            commit([...latest.current, result.slug])
          }
          setMessage(addedText(result.title))
          setQuery((current) => (current.trim() === newTitle ? "" : current))
        }
      }
    } catch {
      // Messages of server actions are hidden in production, so none is shown.
      failure = createErrorText
    }
    creating.current = false
    setPending(false)
    if (failure !== undefined && resets.current === startedAt) {
      setError(failure)
    }
  }

  function remove(slug: string, index: number) {
    commit(value.filter((other) => other !== slug))
    setMessage(removedText(titleOf(slug)))
    // The focused chip goes away: move to its neighbour.
    const buttons =
      rootRef.current?.querySelectorAll<HTMLButtonElement>("[data-remove]")
    const next = buttons?.[index + 1] ?? buttons?.[index - 1]
    if (next) next.focus()
    else triggerRef.current?.focus()
  }

  const errorLine = error && (
    <p role="alert" className="flex gap-2 text-caption leading-snug text-destructive">
      <span aria-hidden className="font-mono text-code leading-snug">
        [!]
      </span>
      {error}
    </p>
  )

  return (
    <div
      ref={rootRef}
      data-slot="tag-picker"
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-2",
        !iconOnly && "w-full",
        className
      )}
    >
      {showSelected && value.length > 0 && (
        <ul aria-label={selectedLabel} className="contents">
          {value.map((slug, index) => (
            <li
              key={slug}
              className="flex min-h-9 max-w-full items-center gap-1 rounded-lg bg-secondary pl-3 text-base text-secondary-foreground"
            >
              <span className="min-w-0 py-1 wrap-anywhere">{titleOf(slug)}</span>
              <Button
                type="button"
                data-remove
                variant="ghost"
                size="icon-lg"
                disabled={disabled}
                aria-label={removeText(titleOf(slug))}
                onClick={() => remove(slug, index)}
                className="hover:bg-foreground/10 dark:hover:bg-foreground/10"
              >
                <XIcon />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <Combobox.Root<string, true>
        multiple
        autoHighlight
        items={items}
        value={value}
        onValueChange={(next) => {
          if (next.includes(CREATE)) {
            void create(title)
            return
          }
          const added = next.find((slug) => !value.includes(slug))
          const removed = value.find((slug) => !next.includes(slug))
          if (added !== undefined) setMessage(addedText(titleOf(added)))
          if (removed !== undefined) setMessage(removedText(titleOf(removed)))
          commit(next)
        }}
        inputValue={query}
        onInputValueChange={(next, details) => {
          // Creating picks a list entry, which would clear the search text.
          if (creating.current && details.reason !== "input-change") return
          setQuery(next)
          if (details.reason === "input-change") setError(undefined)
        }}
        open={open}
        onOpenChange={(next) => setOpen(next)}
        itemToStringLabel={titleOf}
        filter={(slug, search) =>
          slug === CREATE ||
          foldText(titleOf(slug)).includes(foldText(search)) ||
          foldText(slug).includes(foldText(search))
        }
        disabled={disabled}
        // Its hidden input is also how a reset of that form is noticed.
        form={form}
      >
        <Combobox.Trigger
          ref={triggerRef}
          id={id}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          render={
            iconOnly ? (
              <IconButton variant="outline" label={label} count={value.length}>
                <TagsIcon />
              </IconButton>
            ) : (
              // The combobox role takes no name from the content.
              <Button
                variant="outline"
                aria-label={label}
                className="aria-invalid:ring-0"
              >
                <TagsIcon data-icon="inline-start" />
                {label}
              </Button>
            )
          }
        />
        <Combobox.Portal>
          <Combobox.Positioner
            align="start"
            sideOffset={4}
            className="isolate z-50"
          >
            <Combobox.Popup
              data-slot="tag-picker-content"
              aria-label={label}
              className="flex max-h-(--available-height) w-72 max-w-(--available-width) origin-(--transform-origin) flex-col gap-1 rounded-lg bg-popover p-1 text-base text-popover-foreground ring-1 ring-border forced-colors:outline-solid forced-colors:outline-1 duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none! motion-reduce:transition-none"
            >
              <Combobox.Input
                aria-label={searchPlaceholder}
                // A surrounding Field would give the search box the name of the field.
                aria-labelledby={undefined}
                // Enter in it must not submit the form.
                form={undefined}
                placeholder={searchPlaceholder}
                className="h-10 w-full shrink-0 rounded-lg border border-input bg-muted px-3 text-base outline-none focus-visible:outline-hidden placeholder:text-muted-foreground focus-visible:border-ring focus-visible:bg-background"
              />
              <Combobox.Empty className="px-2 text-muted-foreground not-empty:py-2">
                {emptyText}
              </Combobox.Empty>
              <Combobox.List
                aria-label={label}
                className="max-h-72 min-h-0 scroll-py-1 overflow-y-auto overscroll-contain empty:hidden"
              >
                {(slug: string) => (
                  <Combobox.Item
                    key={slug}
                    value={slug}
                    disabled={slug === CREATE && pending}
                    className="flex min-h-10 cursor-default items-center gap-2 rounded-md px-2 py-1.5 outline-none select-none data-disabled:text-muted-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:outline-solid forced-colors:data-highlighted:-outline-offset-2"
                  >
                    {slug === CREATE ? (
                      <>
                        {pending ? (
                          <Spinner aria-label={creatingText} />
                        ) : (
                          <PlusIcon aria-hidden className="size-4 shrink-0" />
                        )}
                        <span className="min-w-0 wrap-anywhere">
                          {createText(title)}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="min-w-0 flex-1 wrap-anywhere">
                          {titleOf(slug)}
                        </span>
                        <Combobox.ItemIndicator className="flex shrink-0">
                          <CheckIcon aria-hidden className="size-4" />
                        </Combobox.ItemIndicator>
                      </>
                    )}
                  </Combobox.Item>
                )}
              </Combobox.List>
              {errorLine && <div className="px-2 py-1">{errorLine}</div>}
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
      {/* The list is closed when a slow creation fails. */}
      {!open && errorLine && <div className="w-full">{errorLine}</div>}
      <span role="status" className="sr-only">
        {message}
      </span>
      {name &&
        value.map((slug) => (
          <input
            key={slug}
            type="hidden"
            name={name}
            form={form}
            value={slug}
            disabled={disabled}
          />
        ))}
    </div>
  )
}

export { TagPicker, type Tag }
