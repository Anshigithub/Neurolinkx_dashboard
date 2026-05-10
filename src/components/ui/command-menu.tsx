"use client";

import {
    Command,
    CommandInput,
    CommandItem,
    CommandList,
} from "cmdk";

export default function CommandMenu() {
  return (
    <Command className="border rounded-xl p-4">
      <CommandInput placeholder="Search..." />

      <CommandList>
        <CommandItem>
          Dashboard
        </CommandItem>

        <CommandItem>
          Shipments
        </CommandItem>
      </CommandList>
    </Command>
  );
}