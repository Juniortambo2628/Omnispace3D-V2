<?php

namespace App\Filament\Resources\GalleryItems\Schemas;

use App\Models\GalleryItem;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class GalleryItemForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->components([
            Select::make('category')->options(GalleryItem::CATEGORIES)->required(),
            FileUpload::make('image')->image()->disk('public')->directory('gallery')->maxSize(8192)->requiredWithout('video_url')
                ->helperText('Real, credited event photography only.'),
            TextInput::make('video_url')->url()->regex('/(youtube\.com|youtu\.be|vimeo\.com)/')->helperText('YouTube/Vimeo only.'),
            TextInput::make('caption')->required(),
            TextInput::make('event'),
            TextInput::make('photographer_credit')->required(),
            Select::make('case_study_id')->relationship('caseStudy', 'title')->searchable()->preload(),
            Toggle::make('published')->default(true),
            TextInput::make('sort')->numeric()->default(0),
        ]);
    }
}
