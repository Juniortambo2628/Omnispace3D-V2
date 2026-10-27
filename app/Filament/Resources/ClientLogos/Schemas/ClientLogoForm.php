<?php

namespace App\Filament\Resources\ClientLogos\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class ClientLogoForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('name')->required(),
            FileUpload::make('logo')->image()->disk('public')->directory('logos')->acceptedFileTypes(['image/svg+xml', 'image/png', 'image/webp']),
            Toggle::make('permission_on_file')->label('Written permission on file')->helperText('Logo stays off the wall until ticked (§8.3).'),
            Toggle::make('is_un_agency')->label('UN agency')->helperText('UN emblems never appear on the logo wall — name them in case-study text instead (standing rule 2).'),
            TextInput::make('sort')->numeric()->default(0),
        ]);
    }
}
