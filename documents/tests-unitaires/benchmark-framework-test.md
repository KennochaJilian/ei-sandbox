# Benchmark des frameworks de tests unitaires Angular

## Tableau comparatif

| Critère | Vitest | Jasmine + Karma | Jest |
|---|---|---|---|
| Statut dans Angular | ⭐ Default depuis Angular 21 | ⚠️ Legacy / déprécié | Non officiel |
| Performance | ⭐⭐⭐⭐ Très rapide | ⭐ Lente | ⭐⭐⭐ Rapide |
| Browser réel | Oui (browser mode) | Oui | Non |
| Mocking / spies | Bon | Basique | ⭐⭐⭐ Excellent |
| Setup Angular | ⭐⭐⭐⭐ Simple (maintenant intégré) | ⭐⭐⭐⭐ Natif historique | ⭐⭐ Nécessite preset |
| Expérience dev | ⭐⭐⭐⭐ Moderne | ⭐⭐ Vieillissante | ⭐⭐⭐ Bonne |
| CI/CD | ⭐⭐⭐⭐ Rapide | ⭐ Lent | ⭐⭐⭐ Bon |
| Future Angular | ⭐⭐⭐⭐ Recommandé | ❌ Abandon progressif | ⚠️ Non prioritaire |

---

# 1. Vitest

## Principe

Framework moderne basé sur **Vite**, conçu pour être extrêmement rapide et compatible avec les outils modernes (**ESM**, **TypeScript**).

Depuis **Angular 21**, il est devenu **le runner par défaut des nouveaux projets Angular**.

---

## Avantages

### Performance

- Démarrage quasi instantané
- Re-run intelligent des tests modifiés
- Parallélisation native

Vitest est considéré comme **beaucoup plus rapide que Karma** et conçu pour un feedback immédiat pendant le développement.

### API moderne

- API proche de Jest (`describe`, `it`, `expect`)
- Support natif TypeScript
- ESM native

### Browser mode

Peut exécuter les tests **dans un vrai navigateur**, comme Karma mais avec plus de flexibilité.

### Intégration Angular

- Angular CLI support natif
- Compatible avec `TestBed`
- Migration simple depuis Jasmine

---

## Inconvénients

- Écosystème Angular encore en maturation
- Certains matchers Jasmine n’existent pas (`toBeTrue`, etc.)
- Tooling Angular encore en transition

---

## Cas d’usage

✔ nouveaux projets Angular  
✔ CI rapide  
✔ DX moderne  

NB : 30 millions de téléchargements / semaine

---

# 2. Jasmine + Karma

## Principe

Stack historique d’Angular :

- **Karma** → test runner (lance un navigateur)
- **Jasmine** → framework de test

Pendant longtemps c’était **la solution officielle Angular**.

---

## Avantages

### Intégration Angular parfaite

- CLI intégré
- Configuration minimale
- Énorme documentation

### Tests en vrai navigateur

Les tests s’exécutent dans **Chrome / Firefox / etc.**

### Stabilité

Très utilisé dans les **grands projets legacy**.

---

## Inconvénients

### Performance faible

Karma lance un navigateur pour exécuter les tests → **lourd et lent**.

### Technologie vieillissante

- Architecture ancienne
- DX moins agréable

### Dépréciation

Karma est **déprécié et sera progressivement abandonné dans Angular**.

---

## Cas d’usage

✔ projets Angular existants  
✔ migration progressive  

---

# 3. Jest

## Principe

Framework de test complet développé par **Meta** (écosystème React).

Il combine :

- runner
- assertions
- mocking
- snapshot testing

Contrairement à Karma, il exécute les tests **sans navigateur**.

---

## Avantages

### Performance

Jest peut être **2 à 3 fois plus rapide que Karma** car il n’ouvre pas de navigateur.

### Fonctionnalités avancées

- Mocking très puissant
- Snapshot testing
- Parallelisation
- Cache intelligent

### Large adoption JS

36 millions de dl / semaine

---

## Inconvénients

### Support Angular non officiel

Angular n’a jamais choisi Jest comme standard.

Il nécessite généralement :
```bash
jest-preset-angular
```
Et une adaptation pour tourner en TS 
Pour exécuter TypeScript correctement, il faut :
- Babel
- ts-jest
- Des configurations personnalisées

### Problèmes fréquents

- Configuration complexe
- Incompatibilités ESM
- Fragile sur certains projets

---

## Cas d’usage

Jest est particulièrement performant dans les cas suivants :

✔ Applications legacy utilisant Webpack, Babel ou CommonJS  
✔ React Native (Vitest ne supporte pas encore React Native)  
✔ Systèmes d’entreprise existants construits autour de l’écosystème et des outils Jest

## Comparaison des mocks : Vitest vs Jest

| Critère | Vitest | Jest |
|---|---|---|
| **Maturité** | ✅ Très bonne, API inspirée de Jest, mais pas encore totalement exhaustive | ⭐⭐⭐⭐ Très mature et robuste, spécialement sur les cas limites |
| **Cas limites / edge cases** | ⚠️ 95% compatible avec Jest, mais certains mocks spécifiques peuvent nécessiter des ajustements | ⭐ Gère bien tous les cas limites connus |
| **Mocks spécifiques à l’environnement** | ⚠️ Support limité, certains mocks liés à Jest-environment (Node, JSDOM) peuvent échouer | ⭐ Gère Jest-environment (Node, JSDOM) parfaitement |
| **Interactions avec le DOM / JSDOM** | ⚠️ Fonctionne pour la plupart des cas simples, mais certaines interactions avancées nécessitent des tweaks | ⭐ Très stable avec JSDOM, y compris pour les événements et timers |
| **Syntaxe / API** | Très proche de Jest (`vi.fn()`, `vi.spyOn()`, `vi.mock()`) | API standard Jest (`jest.fn()`, `jest.spyOn()`, `jest.mock()`) |

---

## Résumé pratique

- **Jest** est plus mature et robuste pour les mocks complexes, surtout dans les projets legacy ou monorepos où des edge cases ou interactions avec JSDOM sont fréquents.  
- **Vitest** couvre la majorité des besoins (≈95%), mais certains mocks très spécifiques à Jest peuvent nécessiter un ajustement.  
- Pour un **nouveau projet Angular moderne** avec des besoins classiques, Vitest est suffisant.  
- Pour des **tests avancés de DOM** ou des systèmes hérités construits autour de Jest, Jest reste plus sûr.