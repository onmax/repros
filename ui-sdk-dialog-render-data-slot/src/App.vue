<script setup>
import { Dialog, DialogContent, DialogTrigger } from "@ui-sdk/vue/dialog"
import { Drawer, DrawerContent, DrawerTrigger } from "@ui-sdk/vue/drawer"
</script>

<template>
  <Dialog>
    <DialogTrigger>Open Dialog</DialogTrigger>
    <DialogContent>
      <input aria-label="First" />
      <button>Last</button>
    </DialogContent>
  </Dialog>

  <Dialog>
    <DialogTrigger>Open Dialog with own data-slot</DialogTrigger>
    <DialogContent>
      <template #render="{ props }">
        <div v-bind="props" data-slot="sheet-content">
          <input aria-label="First" />
          <button>Last</button>
        </div>
      </template>
    </DialogContent>
  </Dialog>

  <Drawer>
    <DrawerTrigger>Open Drawer</DrawerTrigger>
    <DrawerContent>
      <input aria-label="First" />
      <button>Last</button>
    </DrawerContent>
  </Drawer>

  <Drawer>
    <DrawerTrigger>Open Drawer with own data-slot</DrawerTrigger>
    <DrawerContent>
      <template #render="{ props }">
        <div v-bind="props" data-slot="sheet-content">
          <input aria-label="First" />
          <button>Last</button>
        </div>
      </template>
    </DrawerContent>
  </Drawer>
</template>
