<script setup lang="ts">
import { Form, Head, usePage } from '@inertiajs/vue3';
import { Link } from '@inertiajs/vue3';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/DeleteUser.vue';
import Heading from '@/components/Heading.vue';
import InputError from '@/components/InputError.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/profile';
import {
    destroy as destroyPushSubscription,
    store as storePushSubscription,
    test as testPushNotification,
} from '@/routes/push-subscriptions';
import { send } from '@/routes/verification';

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'settings.account.profile.title',
                href: edit(),
            },
        ],
    },
});

const page = usePage();
const { t } = useI18n();
const user = computed(() => page.props.auth.user);
const pushPublicKey = computed(() => page.props.pushPublicKey as string | null);
const pushSupported = ref(false);
const pushEnabled = ref(false);
const pushProcessing = ref(false);
const pushMessage = ref('');

const getCsrfToken = (): string =>
    document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')
        ?.content ?? '';

const urlBase64ToUint8Array = (value: string): Uint8Array<ArrayBuffer> => {
    const padding = '='.repeat((4 - (value.length % 4)) % 4);
    const base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/');
    const raw = atob(base64);
    const output = new Uint8Array(raw.length);

    for (let index = 0; index < raw.length; index += 1) {
        output[index] = raw.charCodeAt(index);
    }

    return output;
};

const arrayBufferToBase64Url = (value: ArrayBuffer): string => {
    const bytes = new Uint8Array(value);
    let binary = '';

    bytes.forEach((byte) => {
        binary += String.fromCharCode(byte);
    });

    return btoa(binary)
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/g, '');
};

const requestJson = async (
    url: string,
    method: 'POST' | 'DELETE',
    body: object,
) => {
    const response = await fetch(url, {
        method,
        credentials: 'same-origin',
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': getCsrfToken(),
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
};

const enablePush = async () => {
    if (!pushPublicKey.value) {
        pushMessage.value = t('settings.push.missingKeys');

        return;
    }

    pushProcessing.value = true;
    pushMessage.value = '';

    try {
        const permission = await Notification.requestPermission();

        if (permission !== 'granted') {
            pushMessage.value = t('settings.push.permissionDenied');

            return;
        }

        const registration = await navigator.serviceWorker.ready;
        const existing = await registration.pushManager.getSubscription();
        const subscription =
            existing ??
            (await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(
                    pushPublicKey.value,
                ),
            }));
        const p256dh = subscription.getKey('p256dh');
        const auth = subscription.getKey('auth');

        if (!p256dh || !auth) {
            throw new Error('Push subscription keys are unavailable.');
        }

        await requestJson(storePushSubscription.url(), 'POST', {
            endpoint: subscription.endpoint,
            keys: {
                p256dh: arrayBufferToBase64Url(p256dh),
                auth: arrayBufferToBase64Url(auth),
            },
            contentEncoding: 'aes128gcm',
        });

        pushEnabled.value = true;
        pushMessage.value = t('settings.push.enabled');
    } catch (error) {
        console.error(error);
        pushMessage.value = t('settings.push.enableFailed');
    } finally {
        pushProcessing.value = false;
    }
};

const disablePush = async () => {
    pushProcessing.value = true;
    pushMessage.value = '';

    try {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();

        if (subscription) {
            await requestJson(destroyPushSubscription.url(), 'DELETE', {
                endpoint: subscription.endpoint,
            });
            await subscription.unsubscribe();
        }

        pushEnabled.value = false;
        pushMessage.value = t('settings.push.disabled');
    } catch (error) {
        console.error(error);
        pushMessage.value = t('settings.push.disableFailed');
    } finally {
        pushProcessing.value = false;
    }
};

const sendTestPush = async () => {
    pushProcessing.value = true;
    pushMessage.value = '';

    try {
        await requestJson(testPushNotification.url(), 'POST', {});
        pushMessage.value = t('settings.push.testSent');
    } catch (error) {
        console.error(error);
        pushMessage.value = t('settings.push.testFailed');
    } finally {
        pushProcessing.value = false;
    }
};

onMounted(async () => {
    pushSupported.value =
        'serviceWorker' in navigator &&
        'PushManager' in window &&
        'Notification' in window;

    if (!pushSupported.value) {
        return;
    }

    const registration = await navigator.serviceWorker.ready;
    pushEnabled.value = Boolean(
        await registration.pushManager.getSubscription(),
    );
});
</script>

<template>
    <Head :title="$t('settings.account.profile.title')" />

    <h1 class="sr-only">{{ $t('settings.account.profile.title') }}</h1>

    <div class="flex flex-col space-y-6">
        <Heading
            variant="small"
            :title="$t('settings.account.profile.title')"
            :description="$t('settings.account.profile.description')"
        />

        <Form
            v-bind="ProfileController.update.form()"
            class="space-y-6"
            v-slot="{ errors, processing }"
        >
            <div class="grid gap-2">
                <Label for="name">{{
                    $t('settings.account.profile.name')
                }}</Label>
                <Input
                    id="name"
                    class="mt-1 block w-full"
                    name="name"
                    :default-value="user.name"
                    required
                    autocomplete="name"
                    :placeholder="
                        $t('settings.account.profile.namePlaceholder')
                    "
                />
                <InputError class="mt-2" :message="errors.name" />
            </div>

            <div class="grid gap-2">
                <Label for="email">{{
                    $t('settings.account.profile.email')
                }}</Label>
                <Input
                    id="email"
                    type="email"
                    class="mt-1 block w-full"
                    name="email"
                    :default-value="user.email"
                    required
                    autocomplete="username"
                    :placeholder="
                        $t('settings.account.profile.emailPlaceholder')
                    "
                />
                <InputError class="mt-2" :message="errors.email" />
            </div>

            <div v-if="page.props.mustVerifyEmail && !user.email_verified_at">
                <p class="-mt-4 text-sm text-muted-foreground">
                    {{ $t('settings.account.profile.unverified') }}
                    <Link
                        :href="send()"
                        as="button"
                        class="text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500"
                    >
                        {{ $t('settings.account.profile.resend') }}
                    </Link>
                </p>

                <div
                    v-if="page.props.status === 'verification-link-sent'"
                    class="mt-2 text-sm font-medium text-green-600"
                >
                    {{ $t('settings.account.profile.verificationSent') }}
                </div>
            </div>

            <div class="flex items-center gap-4">
                <Button
                    :disabled="processing"
                    data-test="update-profile-button"
                    >{{ $t('settings.account.profile.save') }}</Button
                >
            </div>
        </Form>
    </div>

    <section class="space-y-4 border-t pt-6">
        <Heading
            variant="small"
            :title="$t('settings.push.title')"
            :description="$t('settings.push.description')"
        />

        <p v-if="!pushSupported" class="text-sm text-muted-foreground">
            {{ $t('settings.push.unsupported') }}
        </p>

        <template v-else>
            <div class="flex flex-wrap items-center gap-3">
                <Button
                    v-if="!pushEnabled"
                    :disabled="pushProcessing"
                    @click="enablePush"
                >
                    {{ $t('settings.push.enable') }}
                </Button>
                <Button
                    v-else
                    variant="outline"
                    :disabled="pushProcessing"
                    @click="disablePush"
                >
                    {{ $t('settings.push.disable') }}
                </Button>
                <Button
                    v-if="pushEnabled"
                    variant="ghost"
                    :disabled="pushProcessing"
                    @click="sendTestPush"
                >
                    {{ $t('settings.push.test') }}
                </Button>
            </div>

            <p v-if="pushMessage" class="text-sm text-muted-foreground">
                {{ pushMessage }}
            </p>
        </template>
    </section>

    <DeleteUser />
</template>
