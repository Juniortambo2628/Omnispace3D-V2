<?php

namespace App\Filament\Resources\Enquiries\Schemas;

use App\Models\Enquiry;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

/** What the visitor sent is read-only; only the handled date is editable. */
class EnquiryForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->columns(3)->components([
            Section::make('From the website')->columnSpan(2)->columns(2)->schema([
                Select::make('route')->label('About')->options(Enquiry::ROUTES)->disabled(),
                TextInput::make('name')->disabled(),
                TextInput::make('organisation')->disabled(),
                TextInput::make('email')->disabled(),
                TextInput::make('phone')->disabled(),
                Textarea::make('note')->rows(8)->disabled()->columnSpanFull(),
            ]),
            Section::make('Follow-up')->columnSpan(1)->schema([
                DateTimePicker::make('handled_at')->label('Handled on')
                    ->helperText('Set when someone has replied. Clear it to mark as new again.'),
            ]),
        ]);
    }
}
