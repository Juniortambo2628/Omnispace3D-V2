<?php

namespace App\Filament\Resources\Services\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class ServiceForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('name')->required(),
            TextInput::make('slug')->required()->unique(ignoreRecord: true)->disabledOn('edit')->helperText('Fixed after creation — URLs are indexed.'),
            TextInput::make('door_copy')->required()->columnSpanFull(),
            Textarea::make('summary')->columnSpanFull(),
            RichEditor::make('body')->toolbarButtons(['h2', 'h3', 'bold', 'italic', 'bulletList', 'orderedList', 'link'])->columnSpanFull(),
            TagsInput::make('capabilities')->label('Owned capability proof strip')->columnSpanFull(),
            FileUpload::make('hero_image')->image()->disk('public')->directory('services'),
            TextInput::make('hero_photographer_credit')->requiredWith('hero_image'),
            TextInput::make('sort')->numeric()->default(0),
        ]);
    }
}
