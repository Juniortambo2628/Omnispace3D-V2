<?php

namespace App\Filament\Pages;

use App\Models\Setting;
use BackedEnum;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Concerns\InteractsWithForms;
use Filament\Forms\Contracts\HasForms;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;

/** Homepage media + the footer company record (Blueprint §6.6), stored in the settings table. */
class SiteSettings extends Page implements HasForms
{
    use InteractsWithForms;

    protected string $view = 'filament.pages.site-settings';

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedCog6Tooth;

    protected static ?string $title = 'Site settings';

    protected static string|\UnitEnum|null $navigationGroup = 'Settings';

    protected static ?int $navigationSort = 1;

    public ?array $data = [];

    private const KEYS = [
        'home_hero_image', 'home_hero_video_url', 'home_owned_image',
        'address', 'phones', 'email', 'memberships', 'socials', 'us_office_confirmed', 'new_business',
    ];

    public function mount(): void
    {
        $this->form->fill(collect(self::KEYS)->mapWithKeys(fn ($k) => [$k => Setting::get($k)])->all());
    }

    public function form(Schema $schema): Schema
    {
        return $schema->statePath('data')->components([
            Section::make('Homepage')->columns(2)->schema([
                FileUpload::make('home_hero_image')->label('Hero still')->image()->disk('public')->directory('home')->maxSize(8192)
                    ->helperText('Shown first and behind the film. Real, credited event photography only.'),
                FileUpload::make('home_owned_image')->label('“Owned, not hired” band')->image()->disk('public')->directory('home')->maxSize(8192),
                TextInput::make('home_hero_video_url')->label('Hero film (optional)')->url()->columnSpanFull()
                    ->regex('/(youtube\.com|youtu\.be|vimeo\.com)/')
                    ->helperText('45–60s, YouTube or Vimeo link. Plays muted on loop; never self-hosted.'),
            ]),
            Section::make('Company record (footer + search engines)')->columns(2)->schema([
                TextInput::make('address.streetAddress')->label('Street / building')->required(),
                TextInput::make('address.addressLocality')->label('City')->required(),
                TextInput::make('email')->email()->required(),
                TagsInput::make('phones'),
                TagsInput::make('memberships')->placeholder('EMAK'),
                TagsInput::make('socials')->placeholder('https://www.linkedin.com/company/…')
                    ->helperText('Full profile URLs — Facebook, Instagram, LinkedIn, YouTube. Shown as footer links.'),
                Toggle::make('us_office_confirmed')->label('Atlanta office confirmed current')
                    ->helperText('Open item 5 in the blueprint: keep off until confirmed.'),
            ]),
            Section::make('New-business contact (Contact page)')->columns(2)
                ->description('A named person with a direct line (Blueprint §6.6). Hidden on the site until a name is entered.')
                ->schema([
                    TextInput::make('new_business.name')->label('Name'),
                    TextInput::make('new_business.title')->label('Title'),
                    TextInput::make('new_business.email')->label('Direct email')->email(),
                    TextInput::make('new_business.phone')->label('Direct phone')->tel(),
                ]),
        ]);
    }

    public function save(): void
    {
        $state = $this->form->getState();
        $state['address'] = ['addressCountry' => 'KE', ...($state['address'] ?? [])];

        foreach (self::KEYS as $key) {
            Setting::updateOrCreate(['key' => $key], ['value' => $state[$key] ?? null]);
        }

        Notification::make()->title('Settings saved')->success()->send();
    }
}
