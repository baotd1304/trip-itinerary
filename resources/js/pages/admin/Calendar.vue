<script setup lang="ts">
import { Head, Link, router, usePage } from '@inertiajs/vue3';
import {
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
} from '@lucide/vue';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import ImageLightbox from '@/components/trips/ImageLightbox.vue';
import TripDeleteDialog from '@/components/trips/TripDeleteDialog.vue';
import TripFormDialog from '@/components/trips/TripFormDialog.vue';
import TripRejectDialog from '@/components/trips/TripRejectDialog.vue';
import TripReopenRequestDialog from '@/components/trips/TripReopenRequestDialog.vue';
import TripReopenReviewDialog from '@/components/trips/TripReopenReviewDialog.vue';
import { Button } from '@/components/ui/button';
import { useTripDialogs } from '@/composables/useTripDialogs';
import { provideTripRoutes } from '@/composables/useTripRoutes';
import { DIALOG_ACTIONS } from '@/lib/trip-action-presets';
import { adminTripRoutes } from '@/lib/trip-routes-admin';
import admin from '@/routes/admin';
import type { Advisor, Driver, Trip } from '@/types/trip';

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'adminSidebar.calendar',
                href: admin.calendar(),
            },
        ],
    },
});

type CalendarTrip = {
    [key: string]: unknown;
    id: number;
    departureTime: string;
    arrivalTime: string;
    advisorName: string | null;
    driverName: string | null;
    status: string;
};

type CalendarCar = {
    id: number;
    name: string;
    brand: string | null;
    model: string | null;
    licensePlate: string;
};

type CalendarDay = {
    date: string;
    dayName: string;
    dayNumber: string;
    monthName: string;
};

const props = defineProps<{
    cars: CalendarCar[];
    days: CalendarDay[];
    tripByCarAndDay: Record<string, CalendarTrip[]>;
    weekStart: string;
    weekEnd: string;
    previousWeek: string;
    nextWeek: string;
    carsForDialog: CalendarCar[];
    advisors: Advisor[];
    drivers: Driver[];
}>();

const { locale, t } = useI18n();
const page = usePage();
const authUser = computed(
    () =>
        (page.props.auth as { user?: { id: number; name: string } | null })
            ?.user ?? null,
);
const selectedCarId = ref('all');
const sortColumn = ref<'vehicle' | string>('vehicle');
const sortDirection = ref<'asc' | 'desc'>('asc');
const quickCalendarOpen = ref(false);
const calendarMonth = ref(new Date(`${props.weekStart}T00:00:00`));
const quickCalendarRoot = ref<HTMLElement | null>(null);

const closeQuickCalendar = (event: MouseEvent) => {
    if (
        quickCalendarOpen.value &&
        quickCalendarRoot.value &&
        !quickCalendarRoot.value.contains(event.target as Node)
    ) {
        quickCalendarOpen.value = false;
    }
};

onMounted(() => document.addEventListener('click', closeQuickCalendar));
onBeforeUnmount(() =>
    document.removeEventListener('click', closeQuickCalendar),
);

provideTripRoutes(adminTripRoutes);

const {
    mainOpen,
    mode,
    activeTrip,
    deleteOpen,
    reopenRequestOpen,
    reopenReviewOpen,
    rejectTripOpen,
    target,
    reviewAction,
    confirmingId,
    previewImage,
    handleAction,
} = useTripDialogs(adminTripRoutes);

const openTrip = (trip: CalendarTrip) => {
    handleAction({ type: 'view', trip: trip as Trip });
};

const weekdayLabels = computed(() =>
    [1, 2, 3, 4, 5, 6, 0].map((weekday) => {
        const date = new Date(2026, 0, 5 + weekday - 1);

        return new Intl.DateTimeFormat(locale.value, {
            weekday: 'narrow',
        }).format(date);
    }),
);

const calendarGrid = computed(() => {
    const year = calendarMonth.value.getFullYear();
    const month = calendarMonth.value.getMonth();
    const firstDay = new Date(year, month, 1);
    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const gridStart = new Date(year, month, 1 - mondayOffset);

    return Array.from({ length: 42 }, (_, index) => {
        const date = new Date(gridStart);
        date.setDate(gridStart.getDate() + index);

        return {
            date,
            iso: [
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, '0'),
                String(date.getDate()).padStart(2, '0'),
            ].join('-'),
            inMonth: date.getMonth() === month,
            inSelectedWeek:
                date >= new Date(`${props.weekStart}T00:00:00`) &&
                date <= new Date(`${props.weekEnd}T00:00:00`),
        };
    });
});

const calendarMonthLabel = computed(() =>
    new Intl.DateTimeFormat(locale.value, {
        month: 'long',
        year: 'numeric',
    }).format(calendarMonth.value),
);

const changeCalendarMonth = (offset: number) => {
    calendarMonth.value = new Date(
        calendarMonth.value.getFullYear(),
        calendarMonth.value.getMonth() + offset,
        1,
    );
};

const selectWeek = (iso: string) => {
    quickCalendarOpen.value = false;
    router.visit(admin.calendar({ query: { start: iso } }).url);
};

const visibleCars = computed(() => {
    const cars = props.cars.filter(
        (car) =>
            selectedCarId.value === 'all' ||
            String(car.id) === selectedCarId.value,
    );

    return [...cars].sort((left, right) => {
        let comparison = 0;

        if (sortColumn.value === 'vehicle') {
            comparison = left.name.localeCompare(right.name, locale.value);
        } else {
            const leftTrips = tripsFor(left.id, sortColumn.value);
            const rightTrips = tripsFor(right.id, sortColumn.value);
            const leftTime = leftTrips[0]?.departureTime ?? '99:99';
            const rightTime = rightTrips[0]?.departureTime ?? '99:99';
            comparison = leftTime.localeCompare(rightTime);

            if (comparison === 0) {
                comparison = left.name.localeCompare(right.name, locale.value);
            }
        }

        return sortDirection.value === 'asc' ? comparison : -comparison;
    });
});

const sortBy = (column: 'vehicle' | string) => {
    if (sortColumn.value === column) {
        sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';

        return;
    }

    sortColumn.value = column;
    sortDirection.value = 'asc';
};

const sortIcon = (column: 'vehicle' | string) => {
    if (sortColumn.value !== column) {
        return ArrowUpDown;
    }

    return sortDirection.value === 'asc' ? ArrowUp : ArrowDown;
};

const localizedDateRange = computed(() => {
    const formatter = new Intl.DateTimeFormat(locale.value, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });

    return `${formatter.format(new Date(`${props.weekStart}T00:00:00`))} - ${formatter.format(new Date(`${props.weekEnd}T00:00:00`))}`;
});

const localizedWeekButtonRange = computed(() => {
    const formatter = new Intl.DateTimeFormat(locale.value, {
        day: '2-digit',
        month: '2-digit',
    });

    return `${formatter.format(new Date(`${props.weekStart}T00:00:00`))} - ${formatter.format(new Date(`${props.weekEnd}T00:00:00`))}`;
});

const localizedDayName = (day: CalendarDay): string =>
    new Intl.DateTimeFormat(locale.value, { weekday: 'short' }).format(
        new Date(`${day.date}T00:00:00`),
    );

const localizedMonthName = (day: CalendarDay): string =>
    new Intl.DateTimeFormat(locale.value, { month: 'short' }).format(
        new Date(`${day.date}T00:00:00`),
    );

const tripKey = (carId: number, date: string): string => `${carId}:${date}`;

const tripsFor = (carId: number, date: string): CalendarTrip[] =>
    props.tripByCarAndDay[tripKey(carId, date)] ?? [];

const tripStatusClass = (status: string): string => {
    if (status === 'confirmed') {
        return 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
    }

    if (status === 'editing') {
        return 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200';
    }

    return 'border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200';
};
</script>

<template>
    <Head :title="$t('adminCalendar.title')" />

    <div class="space-y-6 p-4 md:p-6">
        <div
            class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
            <div>
                <h1 class="text-2xl font-semibold">
                    {{ $t('adminCalendar.title') }}
                </h1>
                <p class="text-sm text-muted-foreground">
                    {{ localizedDateRange }}
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
                <label class="flex items-center gap-2">
                    <span class="text-sm text-muted-foreground">{{
                        t('adminCalendar.filterVehicle')
                    }}</span>
                    <select
                        v-model="selectedCarId"
                        class="h-9 min-w-40 rounded-md border bg-background px-3 text-sm"
                    >
                        <option value="all">
                            {{ t('adminCalendar.allVehicles') }}
                        </option>
                        <option
                            v-for="car in props.cars"
                            :key="car.id"
                            :value="String(car.id)"
                        >
                            {{ car.name }}
                        </option>
                    </select>
                </label>
                <div ref="quickCalendarRoot" class="relative">
                    <Button
                        variant="outline"
                        @click="quickCalendarOpen = !quickCalendarOpen"
                    >
                        {{ localizedWeekButtonRange }}
                    </Button>
                    <div
                        v-if="quickCalendarOpen"
                        class="absolute right-0 z-50 mt-2 w-80 rounded-lg border bg-background p-3 shadow-lg"
                    >
                        <div class="mb-3 flex items-center justify-between">
                            <Button
                                variant="ghost"
                                size="icon"
                                @click="changeCalendarMonth(-1)"
                            >
                                <ChevronLeft class="size-4" />
                            </Button>
                            <span class="text-sm font-medium">
                                {{ calendarMonthLabel }}
                            </span>
                            <Button
                                variant="ghost"
                                size="icon"
                                @click="changeCalendarMonth(1)"
                            >
                                <ChevronRight class="size-4" />
                            </Button>
                        </div>
                        <div class="grid grid-cols-7 gap-1 text-center">
                            <span
                                v-for="(weekday, index) in weekdayLabels"
                                :key="index"
                                class="py-1 text-xs font-medium text-muted-foreground"
                            >
                                {{ weekday }}
                            </span>
                            <button
                                v-for="day in calendarGrid"
                                :key="day.iso"
                                type="button"
                                class="aspect-square rounded-md text-sm transition-colors hover:bg-accent"
                                :class="{
                                    'text-muted-foreground/40': !day.inMonth,
                                    'bg-primary text-primary-foreground hover:bg-primary':
                                        day.inSelectedWeek,
                                }"
                                @click="selectWeek(day.iso)"
                            >
                                {{ day.date.getDate() }}
                            </button>
                        </div>
                    </div>
                </div>
                <Button variant="outline" size="icon" as-child>
                    <Link
                        :href="
                            admin.calendar({ query: { start: previousWeek } })
                        "
                    >
                        <ChevronLeft class="size-4" />
                        <span class="sr-only">{{
                            $t('adminCalendar.previousWeek')
                        }}</span>
                    </Link>
                </Button>
                <Button variant="outline" as-child>
                    <Link :href="admin.calendar()">
                        {{ $t('adminCalendar.thisWeek') }}
                    </Link>
                </Button>
                <Button variant="outline" size="icon" as-child>
                    <Link
                        :href="admin.calendar({ query: { start: nextWeek } })"
                    >
                        <ChevronRight class="size-4" />
                        <span class="sr-only">{{
                            $t('adminCalendar.nextWeek')
                        }}</span>
                    </Link>
                </Button>
            </div>
        </div>

        <div class="max-h-[80vh] overflow-auto rounded-lg border">
            <table
                class="w-full min-w-[1100px] table-fixed border-collapse text-sm"
            >
                <colgroup>
                    <col
                        v-for="day in [null, ...days]"
                        :key="day?.date ?? 'vehicle'"
                        class="w-[12.5%]"
                    />
                </colgroup>
                <thead>
                    <tr>
                        <th
                            class="sticky top-0 left-0 z-30 bg-muted px-3 py-3 text-left font-medium"
                        >
                            <button
                                type="button"
                                class="flex w-full items-center justify-between gap-2"
                                @click="sortBy('vehicle')"
                            >
                                <span>{{ $t('adminCalendar.vehicle') }}</span>
                                <component
                                    :is="sortIcon('vehicle')"
                                    class="size-4"
                                />
                            </button>
                        </th>
                        <th
                            v-for="day in days"
                            :key="day.date"
                            class="sticky top-0 z-20 border-l bg-muted px-3 py-3 text-center font-medium"
                        >
                            <button
                                type="button"
                                class="w-full"
                                @click="sortBy(day.date)"
                            >
                                <div
                                    class="flex items-center justify-center gap-1"
                                >
                                    <span>{{ localizedDayName(day) }}</span>
                                    <component
                                        :is="sortIcon(day.date)"
                                        class="size-3.5"
                                    />
                                </div>
                                <div class="text-xs text-muted-foreground">
                                    {{ day.dayNumber }}
                                    {{ localizedMonthName(day) }}
                                </div>
                            </button>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr
                        v-for="car in visibleCars"
                        :key="car.id"
                        class="border-t"
                    >
                        <th
                            class="sticky left-0 z-10 bg-background px-3 py-3 text-left font-medium"
                        >
                            <div>{{ car.name }}</div>
                            <div
                                class="text-xs font-normal text-muted-foreground"
                            >
                                {{
                                    [car.brand, car.model, car.licensePlate]
                                        .filter(Boolean)
                                        .join(' - ')
                                }}
                            </div>
                        </th>
                        <td
                            v-for="day in days"
                            :key="day.date"
                            class="h-28 border-l p-2 align-top"
                        >
                            <template
                                v-if="tripsFor(car.id, day.date).length === 0"
                            >
                                <div
                                    class="flex h-full min-h-24 items-center justify-center rounded-md bg-sky-50 text-sm font-medium text-sky-700 dark:bg-sky-950/40 dark:text-sky-300"
                                >
                                
                                    {{ $t('adminCalendar.free') }}
                                </div>
                            </template>
                            <template v-else>
                                <div class="space-y-2">
                                    <button
                                        v-for="trip in tripsFor(
                                            car.id,
                                            day.date,
                                        )"
                                        :key="trip.id"
                                        type="button"
                                        class="w-full rounded-md border p-2 text-left text-xs"
                                        :class="tripStatusClass(trip.status)"
                                        @click="openTrip(trip)"
                                    >
                                        <div class="font-semibold">
                                            {{ trip.departureTime }}-{{
                                                trip.arrivalTime
                                            }}
                                        </div>
                                        <div
                                            v-if="trip.advisorName"
                                            class="mt-1"
                                        >
                                            {{ $t('adminCalendar.advisor') }}:
                                            {{ trip.advisorName }}
                                        </div>
                                        <div v-if="trip.driverName">
                                            {{ $t('adminCalendar.driver') }}:
                                            {{ trip.driverName }}
                                        </div>
                                        <div class="mt-1 opacity-70">
                                            {{
                                                $t(
                                                    `adminCalendar.status.${trip.status}`,
                                                )
                                            }}
                                        </div>
                                    </button>
                                </div>
                            </template>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <TripFormDialog
        v-model:open="mainOpen"
        :mode="mode"
        :trip="activeTrip"
        :cars="props.carsForDialog"
        :advisors="props.advisors"
        :drivers="props.drivers"
        :is-driver="false"
        :is-advisor="false"
        :auth-user="authUser"
        :confirming-id="confirmingId"
        :dialog-actions="DIALOG_ACTIONS"
        @action="handleAction"
        @preview="(url) => (previewImage = url)"
    />

    <TripDeleteDialog v-model:open="deleteOpen" :trip="target" />
    <TripReopenRequestDialog v-model:open="reopenRequestOpen" :trip="target" />
    <TripReopenReviewDialog
        v-model:open="reopenReviewOpen"
        :trip="target"
        :action="reviewAction"
    />
    <TripRejectDialog v-model:open="rejectTripOpen" :trip="target" />
    <ImageLightbox v-model="previewImage" />
</template>
