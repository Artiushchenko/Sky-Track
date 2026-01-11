import { CheckIcon, ChevronsUpDownIcon, XIcon } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList
} from '@/components/ui/command'
import {
	Popover,
	PopoverContent,
	PopoverTrigger
} from '@/components/ui/popover'

import { cn } from '@/lib/utils'

interface Props {
	value: string | undefined
	onChange: (value: string | undefined) => void
	data: string[]
	entityName?: string
	isLoading?: boolean
}

export function FilterSearchSelect({
	value,
	onChange,
	data,
	entityName,
	isLoading
}: Props) {
	const [isOpen, setIsOpen] = useState(false)

	return (
		<Popover open={isOpen} onOpenChange={setIsOpen}>
			<PopoverTrigger asChild className='bg-card dark:bg-card'>
				<Button
					variant='outline'
					role='combobox'
					aria-expanded={isOpen}
					className='w-[180px] justify-between gap-0.5'
					data-testid={`filter-by-${entityName}`}
				>
					<span className='truncate'>
						{isLoading ? 'Loading...' : (value ?? `Select ${entityName}`)}
					</span>

					<div className='flex items-center gap-1'>
						{value && (
							<button
								type='button'
								onPointerDown={e => {
									e.preventDefault()
									e.stopPropagation()
									onChange(undefined)
								}}
							>
								<XIcon className='text-muted-foreground hover:text-foreground h-4 w-4' />
							</button>
						)}
						<ChevronsUpDownIcon className='h-4 w-4 opacity-50' />
					</div>
				</Button>
			</PopoverTrigger>
			<PopoverContent className='w-[180px] p-0'>
				<Command>
					<CommandInput placeholder={`Search ${entityName}`} />
					<CommandList>
						<CommandEmpty>No {entityName} found.</CommandEmpty>
						<CommandGroup>
							{data.map(item => (
								<CommandItem
									key={item}
									value={item}
									onSelect={currentValue => {
										if (currentValue === value) {
											return onChange(undefined)
										}

										onChange(currentValue)
										setIsOpen(false)
									}}
								>
									<CheckIcon
										className={cn(
											'mr-2 h-4 w-4',
											value === item ? 'opacity-100' : 'opacity-0'
										)}
									/>
									{item}
								</CommandItem>
							))}
						</CommandGroup>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	)
}
