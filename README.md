# Synap for SillyTavern

Adds **Synap** to the **Custom Providers** group in SillyTavern's Chat Completion sources. Synap is an OpenAI-compatible model API operated by Linkrra LLC.

## Requirements

- **SillyTavern 1.20.0+ or its staging branch with Custom Providers API v1.** As checked on December 2, 2026, the latest stable release is 1.19.1 and does **not** support this named-provider extension. Stable users can use the manual setup below without an extension.
- A [Synap account and API key](https://synap402.com/). Model access depends on your account's limits and credits.

## Install on a supported version

1. Open **Extensions > Install extension**.
2. Paste `https://github.com/weare-linkrra/SillyTavern-Synap` and confirm.
3. Open **API Connections**, set **API** to **Chat Completion**, and select **Synap** under **Custom Providers**.
4. Enter or select your Synap API key in SillyTavern's key picker.
5. Click **Connect**, then select a model.

The extension does not connect automatically. Model discovery uses Synap's `/v1/models` catalogue through SillyTavern. The default is `qwen3-coder-30b`. Suggestions also include `huihui-ai/qwen3.8-27b-abliterated` and `cognitivecomputations/dolphin-mistral-24b-venice-edition`; availability can change, so prefer the connected model list.

## Manual setup for stable SillyTavern (no extension)

1. Set **API** to **Chat Completion**.
2. Choose **Custom (OpenAI-compatible)** as the source.
3. Set the API URL to `https://synap402.com/v1` (do not append `/chat/completions`).
4. Enter your Synap API key in the API-key field, not in the URL or extra headers.
5. Connect, then choose `qwen3-coder-30b` or another available model from `/v1/models`.

Keep context and output limits within the selected model's catalogue limits. This extension does not change prompts, sampling settings or request parameters. Capabilities such as images and tool calling depend on the model; there is no blanket support claim for all models.

## Privacy and updates

The extension registers connection defaults only. It does not read or store keys, make network requests, add telemetry, modify requests or write settings. SillyTavern handles the key and sends model requests when you connect/use it. Synap's published [privacy policy](https://synap402.com/privacy.html) applies to requests sent to Synap. Automatic extension updates are disabled; review and update manually in SillyTavern.

## Validation

The lifecycle has been tested with an isolated host API stub: repeat activation, disable/re-enable, unsupported API and registration failure. Model IDs and endpoint were checked against the public Synap catalogue on December 2, 2026. A complete SillyTavern installation and authenticated generation through its UI have **not** been tested; these are not implied by the unit checks.

## Support

- [Synap API documentation](https://synap402.com/docs.html)
- [Extension issues](https://github.com/weare-linkrra/SillyTavern-Synap/issues)
- [SillyTavern's provider-integration guide](https://docs.sillytavern.app/for-contributors/provider-integrations/)

This is a provider-maintained third-party extension, not a built-in integration or endorsement by SillyTavern.

## License

AGPL-3.0-only. Based on the lifecycle pattern and manifest format of [SillyTavern's provider extension example](https://github.com/SillyTavern/Extension-ProviderExample) at `a4a3baeed272d34c7259546af2c0c125886bf147`. The standard example's optional settings UI and request hooks are deliberately omitted because Synap's ordinary OpenAI-compatible connection does not require them.
