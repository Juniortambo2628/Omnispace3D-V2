<x-filament-widgets::widget>
    <x-filament::section>
        <x-slot name="heading">Client preview link</x-slot>
        <x-slot name="description">
            Share the whole site, draft cases included, without publishing anything. Visitors see a
            “Preview for review” disclaimer, and search engines never index it.
        </x-slot>

        <div class="flex flex-wrap items-end gap-3">
            <label class="text-sm">
                <span class="block font-medium text-gray-700 dark:text-gray-200">Valid for (days)</span>
                <input type="number" min="1" max="30" wire:model="days"
                    class="mt-1 w-24 rounded-lg border-gray-300 text-sm dark:border-white/10 dark:bg-white/5" />
            </label>
            <x-filament::button wire:click="createLink" icon="heroicon-o-link">Create link</x-filament::button>
        </div>

        @if ($url)
            <div x-data="{ copied: false }" class="mt-5 space-y-2">
                <div class="flex gap-2">
                    <input type="text" readonly value="{{ $url }}" x-ref="link" x-on:focus="$el.select()"
                        class="min-w-0 flex-1 rounded-lg border-gray-300 font-mono text-xs dark:border-white/10 dark:bg-white/5" />
                    <x-filament::button color="gray" icon="heroicon-o-clipboard"
                        x-on:click="navigator.clipboard.writeText($refs.link.value); copied = true; setTimeout(() => copied = false, 2000)">
                        <span x-text="copied ? 'Copied' : 'Copy'">Copy</span>
                    </x-filament::button>
                </div>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                    Expires {{ $expiresOn }}. Anyone with the link can view, so send it only to the client.
                    If their browser session lapses, opening the link again restores the preview.
                </p>
            </div>
        @endif
    </x-filament::section>
</x-filament-widgets::widget>
