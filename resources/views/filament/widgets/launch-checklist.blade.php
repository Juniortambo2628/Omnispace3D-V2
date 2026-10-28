<x-filament-widgets::widget>
    <x-filament::section>
        <x-slot name="heading">Launch checklist</x-slot>
        <x-slot name="description">
            {{ $done }} of {{ count($items) }} content gates met ·
            Site is in <strong>{{ $fullSite ? 'full launch' : 'interim mode' }}</strong>
            {{ $fullSite ? '' : '(public sees Home, Contact and Privacy)' }}
        </x-slot>

        <div class="grid gap-6 lg:grid-cols-3">
            <ul class="space-y-3 lg:col-span-2">
                @foreach ($items as $item)
                    <li>
                        <a href="{{ $item['url'] }}" class="flex items-start gap-3 rounded-lg p-2 hover:bg-gray-50 dark:hover:bg-white/5">
                            @if ($item['done'])
                                <x-filament::icon icon="heroicon-s-check-circle" class="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                            @else
                                <x-filament::icon icon="heroicon-o-ellipsis-horizontal-circle" class="mt-0.5 h-5 w-5 shrink-0 text-gray-400" />
                            @endif
                            <span>
                                <span class="block text-sm font-medium text-gray-950 dark:text-white">{{ $item['label'] }}</span>
                                @unless ($item['done'])
                                    <span class="block text-xs text-gray-500 dark:text-gray-400">{{ $item['hint'] }}</span>
                                @endunless
                            </span>
                        </a>
                    </li>
                @endforeach
            </ul>

            <div class="rounded-lg border-t-4 border-primary-600 bg-primary-50 p-4 dark:bg-white/5">
                <p class="text-xs font-bold uppercase tracking-widest text-primary-700 dark:text-primary-400">Open verifications · Blueprint §2.3</p>
                <ul class="mt-3 list-disc space-y-2 pl-4 text-sm text-gray-700 dark:text-gray-300">
                    @foreach ($open as $line)
                        <li>{{ $line }}</li>
                    @endforeach
                </ul>
            </div>
        </div>
    </x-filament::section>
</x-filament-widgets::widget>
