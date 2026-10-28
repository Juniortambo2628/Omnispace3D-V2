<?php

namespace App\Filament\Resources\CaseStudies\Tables;

use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class CaseStudiesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')
                    ->searchable(),
                TextColumn::make('slug')
                    ->searchable(),
                TextColumn::make('client')
                    ->searchable(),
                TextColumn::make('event')
                    ->searchable(),
                TextColumn::make('year')
                    ->numeric()
                    ->sortable(),
                TextColumn::make('tier')
                    ->numeric()
                    ->sortable(),
                IconColumn::make('is_lead')
                    ->boolean(),
                IconColumn::make('is_featured')
                    ->boolean(),
                ImageColumn::make('hero_image'),
                TextColumn::make('hero_photographer_credit')
                    ->searchable(),
                TextColumn::make('hero_video_url')
                    ->searchable(),
                TextColumn::make('testimonial_attribution')
                    ->searchable(),
                IconColumn::make('testimonial_cleared')
                    ->boolean(),
                IconColumn::make('permission_on_file')
                    ->boolean(),
                TextColumn::make('seo_description')
                    ->searchable(),
                TextColumn::make('sort')
                    ->numeric()
                    ->sortable(),
                TextColumn::make('published_at')
                    ->dateTime()
                    ->sortable(),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                // Opens the public page; while the site is in interim mode, signed-in editors see it in preview.
                \Filament\Actions\Action::make('view')->label('View on site')
                    ->icon(\Filament\Support\Icons\Heroicon::OutlinedArrowTopRightOnSquare)->color('gray')
                    ->url(fn (\App\Models\CaseStudy $record) => route('work.show', $record), shouldOpenInNewTab: true),
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
