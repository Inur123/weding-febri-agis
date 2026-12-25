<?php

namespace App\Support;

use Illuminate\Support\Facades\Vite;

final class InvitationAssets
{
    public const COVER_IMAGE_SOURCE = 'resources/images/heritage-share.jpg';

    public const FAVICON_SOURCE = 'resources/images/heritage-share.jpg';

    public const SHARE_IMAGE_SOURCE = 'resources/images/heritage-share.jpg';

    private const SCENIC_IMAGE_SOURCE = 'resources/images/heritage-scenic.jpg';

    private const COUPLE_PORTRAIT_SOURCE = 'resources/images/prewedding/couple-portrait.jpg';

    private const BRIDE_PORTRAIT_SOURCE = 'resources/images/prewedding/bride-portrait.jpg';

    private const GROOM_PORTRAIT_SOURCE = 'resources/images/prewedding/groom-portrait.jpg';

    private const STYLE_SOURCE = 'resources/css/undangan/style.css';

    private const COMPAT_STYLE_SOURCE = 'resources/css/undangan/compat.css';

    public static function coverImageUrl(): string
    {
        return Vite::asset(self::COVER_IMAGE_SOURCE);
    }

    public static function faviconUrl(): string
    {
        return Vite::asset(self::FAVICON_SOURCE);
    }

    public static function shareImageUrl(): string
    {
        return Vite::asset(self::SHARE_IMAGE_SOURCE);
    }

    public static function scenicImageUrl(): string
    {
        return Vite::asset(self::SCENIC_IMAGE_SOURCE);
    }

    public static function couplePortraitUrl(): string
    {
        return Vite::asset(self::COUPLE_PORTRAIT_SOURCE);
    }

    /** @return list<string> */
    public static function preloadImageUrls(): array
    {
        return [
            self::scenicImageUrl(),
            self::couplePortraitUrl(),
            Vite::asset(self::BRIDE_PORTRAIT_SOURCE),
            Vite::asset(self::GROOM_PORTRAIT_SOURCE),
        ];
    }

    /** @return array{style: string, compat: string} */
    public static function styleUrls(): array
    {
        return [
            'style' => Vite::asset(self::STYLE_SOURCE),
            'compat' => Vite::asset(self::COMPAT_STYLE_SOURCE),
        ];
    }
}
