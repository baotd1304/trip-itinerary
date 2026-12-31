<script setup lang="ts">
import { Check, ChevronDown } from '@lucide/vue';
import { computed, ref } from 'vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

type Person = {
    id: number;
    name: string;
};

const props = defineProps<{
    id?: string;
    items: Person[];
    placeholder: string;
    name: string;
    disabled?: boolean;
}>();

const model = defineModel<number | ''>({ required: true });
const open = ref(false);
const search = ref('');

const sortedItems = computed(() =>
    [...props.items].sort((left, right) => left.id - right.id),
);

const filteredItems = computed(() => {
    const query = search.value.trim().toLocaleLowerCase();

    if (!query) {
        return sortedItems.value;
    }

    return sortedItems.value.filter((person) =>
        `${person.id} ${person.name}`.toLocaleLowerCase().includes(query),
    );
});

const selectedPerson = computed(() =>
    props.items.find((person) => person.id === Number(model.value)) ?? null,
);

const selectPerson = (person: Person) => {
    model.value = person.id;
    open.value = false;
    search.value = '';
};
</script>

<template>
    <Popover v-model:open="open">
        <PopoverTrigger as-child>
            <Button
                type="button"
                :id="id"
                variant="outline"
                role="combobox"
                :aria-expanded="open"
                :disabled="disabled"
                class="w-full justify-between font-normal"
            >
                <span :class="{ 'text-muted-foreground': !selectedPerson }">
                    {{ selectedPerson ? `${selectedPerson.id} - ${selectedPerson.name}` : placeholder }}
                </span>
                <ChevronDown class="size-4 opacity-50" />
            </Button>
        </PopoverTrigger>
        <PopoverContent align="start" class="w-[var(--reka-popper-anchor-width)] p-2">
            <Input
                v-model="search"
                autofocus
                :placeholder="placeholder"
                class="mb-2"
            />
            <div class="max-h-60 overflow-y-auto">
                <button
                    v-for="person in filteredItems"
                    :key="person.id"
                    type="button"
                    class="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent"
                    @click="selectPerson(person)"
                >
                    <Check
                        class="size-4"
                        :class="model === person.id ? 'opacity-100' : 'opacity-0'"
                    />
                    <span>{{ person.id }} - {{ person.name }}</span>
                </button>
                <p
                    v-if="filteredItems.length === 0"
                    class="p-2 text-center text-sm text-muted-foreground"
                >
                    No results
                </p>
            </div>
        </PopoverContent>
    </Popover>
    <input type="hidden" :name="name" :value="model" />
</template>
