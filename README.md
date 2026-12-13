# katsura-provider-llama-cpp

OpenKatsura provider plugin for **llama.cpp** (`llama-server` / GGUF local runtime, Plugin Protocol 1.1) | **OpenKatsura** 的 llama.cpp 本地 GGUF 运行时适配插件。

> **Disclaimer / 免责声明**  
> This is an independent plugin maintained for [OpenKatsura](https://github.com/hsz1273327/openkatsura) and is **not** affiliated with or officially endorsed by the llama.cpp project.  
> 本插件是为 [OpenKatsura](https://github.com/hsz1273327/openkatsura) 维护的独立适配插件，与 llama.cpp 官方项目无隶属关系。

---

## Features / 功能特性

- **Zero API Key Required**: Registers `llama-cpp` as a `local-runtime` provider (`authType: "none"`).
- **Live Server Probing**: Automatically queries `/health`, `/props`, and `/slots` on `llama-server` to detect active models, context window, vision/audio modalities, and available parallel slots.
- **Hardware Concurrency Protection**: Shares `hardwareAnchorKey` (`local-gpu:llama-cpp`) with OpenKatsura's `LocalRuntimeScheduler` to prevent local VRAM OOM across foreground chat, Judge, STT, and TTS workloads.
- **Optional Audio Endpoints**: Supports configuring sibling `whisper.cpp` (`sttBaseUrl`) or GGUF TTS (`ttsBaseUrl`) servers.

---

## Installation / 安装方式

1. Install directly from **OpenKatsura → Settings → Plugins (Marketplace)**, or download `katsura-provider-llama-cpp-*.zip` from [Releases](https://github.com/hsz1273327/katsura-provider-llama-cpp/releases).
2. Grant `app/provider.provide` and `app/network.fetch` capabilities and enable the plugin.
3. Start your local `llama-server` (e.g. `llama-server -m model.gguf --port 8080`) and select **llama.cpp (GGUF)** in OpenKatsura.

---

## License / 开源协议

[Apache-2.0](./LICENSE)
