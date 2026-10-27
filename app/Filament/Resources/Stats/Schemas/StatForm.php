<?php

namespace App\Filament\Resources\Stats\Schemas;

use App\Rules\ScaleOnly;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class StatForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('value')->required()->rule(new ScaleOnly)->placeholder('10,000+'),
            TextInput::make('label')->required()->rule(new ScaleOnly),
            TextInput::make('source')->required()->helperText('Where this figure is verified (Experience Register, certificate, etc.).'),
            Toggle::make('verified')->helperText('Only verified tiles render on the site. Re-verify twice a year.'),
            TextInput::make('sort')->numeric()->default(0),
        ]);
    }
}
