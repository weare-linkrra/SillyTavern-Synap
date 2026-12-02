/**
 * Synap provider for SillyTavern Custom Providers API v1.
 * Based on the lifecycle pattern in SillyTavern/Extension-ProviderExample.
 * Copyright 2026 Linkrra LLC. SPDX-License-Identifier: AGPL-3.0-only
 * No key access, network calls, request hooks or settings writes.
 */
/* global SillyTavern */
let registration = null;

export function onActivate() {
    if (registration) return;
    const { customProviders } = SillyTavern.getContext();
    if (!customProviders || customProviders.apiVersion !== 1) {
        console.warn('[Synap] Custom Providers API v1 is required. Use SillyTavern 1.20.0+ or staging; older versions can use Custom (OpenAI-compatible).');
        return;
    }
    try {
        registration = customProviders.register('synap', {
            label: 'Synap',
            defaults: {
                custom_url: 'https://synap402.com/v1',
                custom_model: 'qwen3-coder-30b',
            },
            models: {
                mode: 'discover',
                suggestions: [
                    { id: 'qwen3-coder-30b', label: 'Qwen3 Coder 30B' },
                    { id: 'huihui-ai/qwen3.8-27b-abliterated', label: 'Qwen3.8 27B (Uncensored)' },
                    { id: 'cognitivecomputations/dolphin-mistral-24b-venice-edition', label: 'Dolphin 24B (Uncensored)' },
                ],
            },
            auth: { mode: 'bearer', required: true },
            documentationUrl: 'https://synap402.com/docs.html',
            supportUrl: 'https://github.com/weare-linkrra/SillyTavern-Synap/issues',
            note: 'Get your API key from your Synap account. Choose a model after connecting; model availability and credit requirements vary.',
        });
    } catch (error) {
        console.error('[Synap] Could not register provider:', error);
    }
}

export function onDisable() {
    if (!registration) return;
    registration.unregister();
    registration = null;
}
