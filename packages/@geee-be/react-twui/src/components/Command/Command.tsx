'use client';

import type { DialogProps } from '@radix-ui/react-dialog';
import { Command as CommandPrimitive } from 'cmdk';
import { Search } from 'lucide-react';
import type { ComponentPropsWithoutRef, ComponentRef, ReactNode } from 'react';
import { cn } from '../../helpers/utils.js';
import { Dialog, DialogContent } from '../Dialog/index.js';

export type CommandProps = ComponentPropsWithoutRef<typeof CommandPrimitive>;

const Command = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive> & {
  ref?: React.Ref<ComponentRef<typeof CommandPrimitive>>;
}) => (
  <CommandPrimitive
    ref={ref}
    className={cn(
      'like-input',
      'items-stretch px-0 py-0 flex h-full w-full flex-col overflow-hidden',
      // // focus
      // 'border-none outline-2 outline-input-focus/50',
      // // color
      // 'bg-input text-input-fg border border-default hover:border-default/70 data-[placeholder]:text-input-fg/50',
      // '[&_[cmdk-input-wrapper]]:border-default [&_[cmdk-input-wrapper]]:hover:border-default/70',
      className,
    )}
    {...props}
  />
);

Command.displayName = CommandPrimitive.displayName;

export interface CommandDialogProps extends DialogProps {
  shouldFilter?: boolean;
  trigger?: ReactNode;
  value?: string;
  onValueChange?: (value: string | undefined) => void;
}

const CommandDialog = ({
  children,
  trigger,
  shouldFilter,
  value,
  onValueChange,
  ...props
}: CommandDialogProps) => {
  return (
    <Dialog {...props}>
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <DialogContent
        className="overflow-hidden p-0 shadow-lg"
        aria-description="Command dialog"
      >
        <Command
          shouldFilter={shouldFilter}
          value={value}
          onValueChange={onValueChange}
          className="rounded-2xl"
        >
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
};

const CommandInput = ({
  ref,
  className,
  icon,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Input> & {
  icon?: ReactNode;
} & { ref?: React.Ref<ComponentRef<typeof CommandPrimitive.Input>> }) => (
  <div
    className="flex items-center border-b border-input-border hover:border-input-border px-4"
    cmdk-input-wrapper=""
  >
    {icon ?? <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />}
    <CommandPrimitive.Input
      ref={ref}
      className={cn(
        'flex h-11 w-full bg-input/100 py-3 text-sm outline-none placeholder:text-input-fg/50 disabled:cursor-not-allowed disabled:text-input-fg/50',
        className,
      )}
      {...props}
    />
  </div>
);

CommandInput.displayName = CommandPrimitive.Input.displayName;

const CommandList = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.List> & {
  ref?: React.Ref<ComponentRef<typeof CommandPrimitive.List>>;
}) => (
  <CommandPrimitive.List
    ref={ref}
    className={cn(
      'max-h-[300px] overflow-y-auto overflow-x-hidden py-1',
      className,
    )}
    {...props}
  />
);

CommandList.displayName = CommandPrimitive.List.displayName;

const CommandEmpty = ({
  ref,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Empty> & {
  ref?: React.Ref<ComponentRef<typeof CommandPrimitive.Empty>>;
}) => (
  <CommandPrimitive.Empty
    ref={ref}
    className="p-2 text-center text-sm italic text-input-fg/70"
    {...props}
  />
);

CommandEmpty.displayName = CommandPrimitive.Empty.displayName;

const CommandLoading = ({
  ref,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Loading> & {
  ref?: React.Ref<ComponentRef<typeof CommandPrimitive.Loading>>;
}) => (
  <CommandPrimitive.Loading
    ref={ref}
    className="p-2 text-center text-sm italic text-input-fg/70"
    {...props}
  />
);

CommandLoading.displayName = CommandPrimitive.Loading.displayName;

const CommandGroup = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Group> & {
  ref?: React.Ref<ComponentRef<typeof CommandPrimitive.Group>>;
}) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn(
      'overflow-hidden [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-input-fg/70',
      className,
    )}
    {...props}
  />
);

CommandGroup.displayName = CommandPrimitive.Group.displayName;

const CommandSeparator = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Separator> & {
  ref?: React.Ref<ComponentRef<typeof CommandPrimitive.Separator>>;
}) => (
  <CommandPrimitive.Separator
    ref={ref}
    className={cn('h-px bg-input-border/20 my-1', className)}
    {...props}
  />
);

CommandSeparator.displayName = CommandPrimitive.Separator.displayName;

const CommandItem = ({
  ref,
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Item> & {
  ref?: React.Ref<ComponentRef<typeof CommandPrimitive.Item>>;
}) => (
  <CommandPrimitive.Item
    ref={ref}
    className={cn(
      'relative flex cursor-pointer leading-none select-none items-center rounded-lg mx-1 px-4 py-2 text-sm min-h-[45px] pl-6 outline-none data-[disabled=true]:pointer-events-none',
      // colors
      'text-input-fg data-[disabled=true]:text-input-fg/50 aria-selected:bg-input-fg/10 aria-selected:text-input-fg',
      className,
    )}
    {...props}
  />
);

CommandItem.displayName = CommandPrimitive.Item.displayName;

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
  CommandSeparator,
};
