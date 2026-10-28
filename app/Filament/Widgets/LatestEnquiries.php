<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\Enquiries\EnquiryResource;
use App\Models\Enquiry;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget;

class LatestEnquiries extends TableWidget
{
    protected static ?int $sort = 3;

    protected int|string|array $columnSpan = 'full';

    protected static ?string $heading = 'New enquiries';

    public function table(Table $table): Table
    {
        return $table
            ->query(Enquiry::query()->whereNull('handled_at')->latest()->limit(5))
            ->paginated(false)
            ->emptyStateHeading('Inbox zero')
            ->emptyStateDescription('New contact-form enquiries will appear here.')
            ->recordUrl(fn (Enquiry $r) => EnquiryResource::getUrl('edit', ['record' => $r]))
            ->columns([
                TextColumn::make('created_at')->label('Received')->since(),
                TextColumn::make('route')->label('About')->badge()->formatStateUsing(fn ($state) => Enquiry::ROUTES[$state] ?? $state),
                TextColumn::make('name')->weight('bold')->description(fn (Enquiry $r) => $r->organisation),
                TextColumn::make('note')->limit(80),
            ]);
    }
}
