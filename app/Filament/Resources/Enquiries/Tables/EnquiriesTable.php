<?php

namespace App\Filament\Resources\Enquiries\Tables;

use App\Models\Enquiry;
use Filament\Actions\Action;
use Filament\Actions\BulkAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

/** The contact-form inbox: newest first, triaged by route, one click to mark handled or reply. */
class EnquiriesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                IconColumn::make('handled')->label('')
                    ->state(fn (Enquiry $r) => (bool) $r->handled_at)
                    ->icon(fn (bool $state) => $state ? Heroicon::OutlinedCheckCircle : Heroicon::OutlinedInboxStack)
                    ->color(fn (bool $state) => $state ? 'gray' : 'warning')
                    ->tooltip(fn (bool $state) => $state ? 'Handled' : 'New'),
                TextColumn::make('created_at')->label('Received')->since()->sortable()
                    ->tooltip(fn (Enquiry $r) => $r->created_at->format('j M Y, H:i')),
                TextColumn::make('route')->label('About')->badge()
                    ->formatStateUsing(fn (string $state) => Enquiry::ROUTES[$state] ?? $state)
                    ->color(fn (string $state) => match ($state) { 'new-business' => 'primary', 'careers' => 'info', default => 'gray' }),
                TextColumn::make('name')->searchable()->weight('bold')
                    ->description(fn (Enquiry $r) => $r->organisation),
                TextColumn::make('email')->searchable()->copyable()->copyMessage('Email copied'),
                TextColumn::make('phone')->toggleable(),
                TextColumn::make('note')->limit(60)->wrap()->toggleable(),
            ])
            ->filters([
                SelectFilter::make('route')->label('About')->options(Enquiry::ROUTES),
                TernaryFilter::make('handled_at')->label('Status')->nullable()
                    ->placeholder('All')->trueLabel('Handled')->falseLabel('New'),
            ])
            ->recordActions([
                Action::make('reply')->icon(Heroicon::OutlinedArrowTopRightOnSquare)->color('gray')
                    ->url(fn (Enquiry $r) => 'mailto:'.$r->email.'?subject='.rawurlencode('Re: your enquiry to OmniSpace 3D')),
                Action::make('handle')->label('Mark handled')->icon(Heroicon::OutlinedCheckCircle)
                    ->visible(fn (Enquiry $r) => ! $r->handled_at)
                    ->action(fn (Enquiry $r) => $r->update(['handled_at' => now()])),
                EditAction::make()->label('Open'),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    BulkAction::make('handle')->label('Mark handled')->icon(Heroicon::OutlinedCheckCircle)
                        ->action(fn (Collection $records) => $records->each->update(['handled_at' => now()]))
                        ->deselectRecordsAfterCompletion(),
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
