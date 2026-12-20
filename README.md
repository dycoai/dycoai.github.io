# DyCoAI

A private Hugo theme maintained for personal use.

Copyright (c) 2026 DyCoAI. All rights reserved.

This software is proprietary. No permission is granted to use, copy, modify, or distribute it without the copyright holder’s written permission. See [LICENSE](https://github.com/mengyaozhu/DyCoAI/blob/main/LICENSE).

Third-party components remain subject to their respective licenses.

Writing blocks distinguish LLM prompts (`task-instruction`, headed Task Instruction) from reader-facing learning objectives (`learning-task`, headed Learning Task). Both are defined separately in `data/writing_blocks.toml`; custom titles do not change a block’s type.

The shared note timezone lives in `data/note_front_matter.toml` as `America/Los_Angeles`. Run `python3 scripts/hugo.py` to build, or `python3 scripts/hugo.py server` for local preview. The wrapper loads the shared file into Hugo configuration and sets the build timezone; deployment uses the same wrapper. DyCoWrite must select this exact file in Options → Front matter. Existing timestamps include their own offsets and are not automatically rewritten when this setting changes.
