import { mkdirSync, writeFileSync } from "node:fs";

const part1 = `Sell one product 4 times: a $125 allergen-filter QR menu for independent restaurants/cafes stuck with a PDF menu—guests can't check allergens on phones, staff get repeat questions.

H0-3: With AI assistant build one mobile template: dish search, 14-allergen filter, printable QR; host demos free on GitHub Pages.
H3-24: On Google Maps find 80 independent restaurants/cafes in one city linking a PDF menu. Prebuild each preview from their own menu (~20 min with assistant). Instagram DM: "Hi, I rebuilt your PDF menu as a mobile page with allergen filters—preview: [link]. If you like it, I publish it with a printable QR for $125, paid only when live. OK to send the QR?"
`;

const part2 = `H24-60: Owner confirms allergen tags; publish, send QR PDF + HTML file, collect $125 via Wise/Stripe payment link on completion.
H60-72: Tweaks; ask each buyer for one neighbor referral.
Fallback: if <4 yeses by H36, same script to 40 bakeries/delis in next city, same $125.
4 x $125 = $500 by H72, $0 upfront.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", part1 + part2, "utf8");
