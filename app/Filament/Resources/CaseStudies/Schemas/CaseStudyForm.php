<?php

namespace App\Filament\Resources\CaseStudies\Schemas;

use App\Rules\ScaleOnly;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

/** The Blueprint §6.3 case-study template as a form. Editors fill fields; layout is untouchable. */
class CaseStudyForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema->columns(3)->components([
            Section::make('Identity')->columnSpan(2)->columns(2)->schema([
                TextInput::make('title')->required()->columnSpanFull()
                    ->helperText('Client — Event, Year (e.g. "UNFPA — Nairobi Summit / ICPD25, 2019")')
                    ->live(onBlur: true)
                    ->afterStateUpdated(fn (?string $state, Set $set, string $operation) => $operation === 'create' ? $set('slug', Str::slug($state)) : null),
                TextInput::make('slug')->required()->unique(ignoreRecord: true),
                TextInput::make('client')->required(),
                TextInput::make('event')->required(),
                TextInput::make('year')->required()->numeric()->minValue(2018)->maxValue(2100),
                Select::make('sectors')->relationship('sectors', 'name')->multiple()->preload(),
                Select::make('services')->relationship('services', 'name')->multiple()->preload(),
            ]),

            Section::make('Publishing')->columnSpan(1)->schema([
                Toggle::make('permission_on_file')->label('Client publication permission on file')
                    ->helperText('Required before the case goes live (§8.1).'),
                DateTimePicker::make('published_at')->helperText('Leave empty to keep as draft.'),
                Select::make('tier')->options([1 => 'Tier 1 — lead / scale', 2 => 'Tier 2 — institutional', 3 => 'Tier 3 — corporate'])->default(3)->required(),
                Toggle::make('is_lead')->label('Homepage lead case'),
                Toggle::make('is_featured')->label('Featured on homepage'),
                TextInput::make('sort')->numeric()->default(0),
            ]),

            Section::make('1 · Hero')->columnSpan(2)->schema([
                FileUpload::make('hero_image')->image()->disk('public')->directory('cases')->imageEditor()->maxSize(8192)
                    ->helperText('Real event photography only — no stock, no AI imagery.'),
                TextInput::make('hero_photographer_credit')->requiredWith('hero_image'),
                TextInput::make('hero_video_url')->url()->regex('/(youtube\.com|youtu\.be|vimeo\.com)/')
                    ->helperText('Optional 60–90s film. YouTube or Vimeo link only.'),
            ]),

            Section::make('2–4 · Story')->columnSpan(2)->schema([
                Textarea::make('context')->rows(3)->helperText('Two or three sentences: who the client is, what was at stake.'),
                Textarea::make('brief')->rows(3)->helperText('What made it complex: protocol level, scale, timeline, site conditions.'),
                RichEditor::make('delivered')->label('What OmniSpace 3D delivered')
                    ->toolbarButtons(['bold', 'italic', 'bulletList', 'orderedList', 'link'])
                    ->helperText('With quantities: sqm, pax, screens, interpretation channels, build days, crew.'),
                Repeater::make('delivery_steps')->label('Delivery steps (numbered on the page)')->schema([
                    TextInput::make('title')->required()->placeholder('Build'),
                    Textarea::make('body')->required()->rows(2)->rule(new ScaleOnly),
                ])->columns(2)->maxItems(8)->reorderable()->collapsible()
                    ->helperText('Brief → design → build → technical production → show-calling → derig. Quantities, never contract values.'),
            ]),

            Section::make('5 · Metrics panel')->columnSpan(2)->schema([
                Repeater::make('metrics')->schema([
                    TextInput::make('value')->required()->rule(new ScaleOnly)->placeholder('10,000+'),
                    TextInput::make('label')->required()->rule(new ScaleOnly)->placeholder('delegates'),
                ])->columns(2)->maxItems(8)->reorderable()
                    ->helperText('Scale only — delegates, countries, sqm, build days. Never contract values (standing rule 1).'),
            ]),

            Section::make('6–7 · Safety & the client’s word')->columnSpan(2)->schema([
                Textarea::make('safety_line')->rows(2),
                Textarea::make('testimonial')->rows(3),
                TextInput::make('testimonial_attribution')->placeholder('Name, Title, Organisation'),
                Toggle::make('testimonial_cleared')->label('Client has cleared this quote for publication'),
            ]),

            Section::make('Photographs (5–12)')->columnSpan(2)->schema([
                Repeater::make('images')->relationship()->orderColumn('sort')->schema([
                    FileUpload::make('path')->image()->disk('public')->directory('cases')->required()->maxSize(8192),
                    TextInput::make('alt')->required(),
                    TextInput::make('photographer_credit')->required(),
                ])->columns(3)->maxItems(12)->collapsible(),
            ]),

            Section::make('SEO')->columnSpan(2)->collapsed()->schema([
                TextInput::make('seo_description')->maxLength(160),
            ]),
        ]);
    }
}
