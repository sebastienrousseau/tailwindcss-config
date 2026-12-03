// SPDX-FileCopyrightText: 2026 Sebastien Rousseau <sebastienrousseau@users.noreply.github.com>
// SPDX-License-Identifier: Apache-2.0 OR MIT

export interface TailwindcssConfig {
  [key: string]: unknown;
}

declare const config: TailwindcssConfig;
export default config;
