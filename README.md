# Cvičení: Fantasy Battle Royale (TypeScript)

**Cíl cvičení:** Procvičit návrh tříd v TypeScriptu, dědičnost a polymorfismus. Všichni bojovníci budou reprezentováni objekty v poli typu `Enemy[]` a pomocí společného rozhraní/metod se budou účastnit simulované bitvy.

---

## Zadání – herní svět

Chceme navrhnout jednoduchý model fantasy battle royale. Grafiku a efekty ignorujeme, zajímá nás jen to, jestli je bojový systém aspoň trochu vybalancovaný.

Úkolem je vytvořit program, který celou bitvu odehraje sám. Na konci se podíváme, která herní třída nejčastěji přežívá – pokud pořád vyhrává jeden typ bojovníka, je systém špatně navržený a potřebuje rebalancování.

---

## Společný předek: `Enemy`

Všichni bojovníci budou mít společného předka:

- Vytvořte abstraktní třídu `Enemy` (nebo základní třídu, ale abstraktní dává větší smysl), která bude reprezentovat obecného nepřítele.
- V poli `combatants` budou objekty typu `Enemy`:

```ts
const combatants: Enemy[] = [/* různí potomci */];
```

### Třída `Enemy` musí umět:

- uchovávat aktuální počet HP a maximální HP (např. `protected currentHp: number`, `protected maxHp: number`)
- vracet informaci:
  - `get hp(): number`
  - `get maxHp(): number`
  - `get isAlive(): boolean` – živý je ten, kdo má kladná HP
- přijímat poškození: `receiveDamage(amount: number): void;`
- vybrat náhodného živého soupeře: `pickOpponent(combatants: Enemy[]): Enemy | null;`
- zaútočit na soupeře: `attack(opponent: Enemy): void;` *(konkrétní chování útoku se bude lišit v potomcích – polymorfismus)*
- textová reprezentace pro výpis na konzoli: `toString(): string` – vrací řádek s informacemi o bojovníkovi (typ, HP, případně další stav)

---

## Potomci

### `Fighter`
Klasický lidský bojovník se zbraní.

- Dědí z `Enemy`.
- Navíc má vlastnost `name: string` (jméno hráče), které se objeví ve `toString()`.
- Jeho útok může být silnější než základní `Enemy` (např. vyšší základní damage, bonus ke zranění).

### `Knight`
Rytíř v brnění.

- Dědí z `Fighter`.
- Má brnění, které snižuje přijaté poškození o pevný počet bodů (např. `-2`, ale minimálně `0`).
- Implementujte to v `receiveDamage` tak, že se skutečná zranění sníží o hodnotu brnění.
- Na druhou stranu jeho útok je slabší než u běžného `Fighter`.

### `Sorcerer`
Čaroděj s magií.

- Dědí z `Enemy` (nebo z nějakého jiného společného předka, podle návrhu).
- Má navíc:
  - `mana: number`
  - `maxMana: number`
- Dokud má dost many, jeho útok je extrémně silný a spotřebovává manu (např. za každý silný útok odečíst určité množství many).
- Jakmile je bez many, jeho útoky jsou slabé.
- Stav many musí být vidět ve `toString()`.

### `Beast`
Anonymní bestie se schopností paralyzovat.

- Dědí z `Enemy`.
- Při útoku má šanci paralyzovat soupeře: paralýza znamená, že soupeř v tomto kole nebude útočit.
- Budete muset někam přidat:
  - vlastnost `isParalyzed: boolean`
  - metodu `removeParalyzed(): void`, která paralýzu na začátku kola zruší

> **Otázka k zamyšlení:** Která třída by měla vlastnost `isParalyzed` a metodu `removeParalyzed()` obsahovat? Dává to větší smysl v `Enemy`, nebo jen v některých potomcích?

---

## Průběh simulace

Vytvořte hlavní smyčku (klidně v `index.ts` nebo v nějaké třídě `BattleSimulator`), která bude:

1. Mít pole `combatants: Enemy[]` naplněné různými typy bojovníků (`Fighter`, `Knight`, `Sorcerer`, `Beast`, …).
2. V každém herním kole:
   - Projde postupně polem `combatants`.
   - S každým bojovníkem:
     - pokud je `isAlive === true` a není paralyzovaný nebo jinak vyřazený,
     - nechá ho vybrat si soupeře `pickOpponent(combatants)` (náhodného živého bojovníka různého od něj samotného, pokud to tak navrhnete),
     - a zaútočit `attack(opponent)`.
     - Pokud je paralyzovaný, v tomto kole neútočí (a na začátku dalšího kola se paralýza zruší).
   - Každý útok vypíše na konzoli:
     - kdo útočil na koho,
     - jak velké poškození způsobil,
     - případně speciální efekty (paralýza, silný magický útok…).
3. Na konci každého kola:
   - vypíše aktuální stav všech bojovníků (`console.log(combatants.map(c => c.toString()).join("\n"))` nebo podobně),
   - zkontroluje, kolik bojovníků je ještě naživu.
4. Simulace končí:
   - když zůstane jeden živý bojovník (vítěz),
   - nebo když nastanou podmínky, které si sami zvolíte (např. maximální počet kol, aby se to nezacyklilo).

---

## Výběr oponenta – `pickOpponent`

Metoda `pickOpponent(combatants: Enemy[]): Enemy | null`:

- dostane referenci na pole všech bojovníků,
- opakovaně náhodně vybírá index, dokud:
  - nenajde živého soupeře,
  - případně podle vašeho rozhodnutí nevybere sama sebe (viz otázka níže),
- vrací vybraného soupeře nebo `null`, pokud není koho napadnout.

---

## Vylepšení (volitelná)

Pokud základ zvládnete, zkuste přidat:

### Iniciativa bojovníků
Každý bojovník má rychlost/iniciativu, podle které se určí pořadí v daném kole. Můžete:
- mít pole `combatants`,
- na začátku kola z něj vytvořit seřazenou kopii podle iniciativy.

### `Berserker`
Nová třída `Berserker`:
- pamatuje si, na koho útočil naposledy,
- snaží se útočit znovu na stejného soupeře, pokud ještě žije,
- pokud soupeř zemřel,
