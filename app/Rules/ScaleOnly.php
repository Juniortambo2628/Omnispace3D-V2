<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

/**
 * Standing rule 1 (Blueprint §2.3): no contract or engagement values on the
 * website — ever. Scale is delegates, countries, sqm, build days, crew.
 */
class ScaleOnly implements ValidationRule
{
    private const MONEY = '/(\bKES\b|\bKSh?s?\b|\bUSD\b|\$|€|£|\bmillion\b|\bbn\b|\bbudget\b|\bcontract value\b)/i';

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (is_string($value) && preg_match(self::MONEY, $value)) {
            $fail('Contract values never appear on the site (standing rule 1). Use scale: delegates, countries, sqm, build days, crew.');
        }
    }
}
