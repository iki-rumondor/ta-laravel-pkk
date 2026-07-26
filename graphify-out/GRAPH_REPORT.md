# Graph Report - .  (2026-07-26)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 566 nodes · 1259 edges · 38 communities (36 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 21 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Illuminate\Http\RedirectResponse
- Button.jsx
- Category
- User
- dependencies
- composer.json
- ProductTransaction
- Product
- scripts
- Illuminate\Foundation\Http\FormRequest
- NotificationPrompt.jsx
- Marketplace/Index.jsx
- HandleInertiaRequests.php
- UserFactory
- CleanStorageCommand
- TestCase.php

## God Nodes (most connected - your core abstractions)
1. `User` - 50 edges
2. `ProductTransaction` - 44 edges
3. `Product` - 30 edges
4. `Button()` - 29 edges
5. `PkkActivity` - 25 edges
6. `ProductTransactionService` - 23 edges
7. `AppLayout()` - 23 edges
8. `Shop` - 22 edges
9. `Category` - 20 edges
10. `AdminDashboardController` - 16 edges

## Surprising Connections (you probably didn't know these)
- `createAdminUser()` --references--> `User`  [EXTRACTED]
  tests/Feature/AdminCategoryTest.php → app/Models/User.php
- `MarketplaceController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/MarketplaceController.php → app/Http/Controllers/Controller.php
- `ProductTransactionController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/ProductTransactionController.php → app/Http/Controllers/Controller.php
- `Show()` --calls--> `showSystemNotification()`  [EXTRACTED]
  resources/js/Pages/Orders/Show.jsx → resources/js/lib/notificationService.js
- `AdminDashboardController` --inherits--> `Controller`  [EXTRACTED]
  app/Http/Controllers/AdminDashboardController.php → app/Http/Controllers/Controller.php

## Import Cycles
- None detected.

## Communities (38 total, 2 thin omitted)

### Community 0 - "Illuminate\Http\RedirectResponse"
Cohesion: 0.06
Nodes (21): CategoryController, AdminDashboardController, AuthenticatedSessionController, RegisterController, Controller, GuideController, NotificationController, PkkActivityController (+13 more)

### Community 1 - "Button.jsx"
Cohesion: 0.08
Nodes (18): PwaInstallPrompt(), QrCodeViewer(), Badge(), Button(), Dialog(), Input(), Table(), TableBody() (+10 more)

### Community 2 - "Category"
Cohesion: 0.09
Nodes (10): Category, Citizen, PkkActivityAttendance, PkkActivityAttendanceObserver, DatabaseSeeder, Illuminate\Database\Eloquent\Factories\HasFactory, Illuminate\Database\Eloquent\Model, Illuminate\Database\Eloquent\Relations\BelongsTo (+2 more)

### Community 3 - "User"
Cohesion: 0.07
Nodes (11): PkkActivity, Shop, User, ShopObserver, PkkActivityPolicy, ProductTransactionPolicy, ShopPolicy, Illuminate\Database\Eloquent\Relations\HasOne (+3 more)

### Community 4 - "dependencies"
Cohesion: 0.04
Nodes (44): axios, class-variance-authority, clsx, concurrently, @inertiajs/react, laravel-vite-plugin, lucide-react, dependencies (+36 more)

### Community 5 - "composer.json"
Cohesion: 0.05
Nodes (43): pestphp/pest-plugin, php-http/discovery, autoload, autoload-dev, psr-4, psr-4, config, allow-plugins (+35 more)

### Community 6 - "ProductTransaction"
Cohesion: 0.10
Nodes (8): getLabel(), label(), ProductTransactionController, ProductTransaction, FileStorageService, ProductTransactionService, Illuminate\Http\UploadedFile, TransactionStatusEnum

### Community 7 - "Product"
Cohesion: 0.12
Nodes (7): MarketplaceController, Product, ProductObserver, AppServiceProvider, RecommendationService, Illuminate\Support\Collection, Illuminate\Support\ServiceProvider

### Community 8 - "scripts"
Cohesion: 0.08
Nodes (26): scripts, dev, post-autoload-dump, post-create-project-cmd, post-root-package-install, post-update-cmd, pre-package-uninstall, setup (+18 more)

### Community 9 - "Illuminate\Foundation\Http\FormRequest"
Cohesion: 0.14
Nodes (5): AttendPkkActivityRequest, StoreProductRequest, StoreShopRequest, StoreTransactionRequest, Illuminate\Foundation\Http\FormRequest

### Community 10 - "NotificationPrompt.jsx"
Cohesion: 0.33
Nodes (5): NotificationPrompt(), getNotificationPermissionStatus(), requestNotificationPermission(), showSystemNotification(), Show()

### Community 12 - "HandleInertiaRequests.php"
Cohesion: 0.33
Nodes (3): HandleInertiaRequests, Illuminate\Foundation\Configuration\Middleware, Inertia\Middleware

### Community 13 - "UserFactory"
Cohesion: 0.38
Nodes (4): bootHasUuid(), UserFactory, Illuminate\Database\Eloquent\Factories\Factory, static

### Community 14 - "CleanStorageCommand"
Cohesion: 0.50
Nodes (3): CleanStorageCommand, Command, Illuminate\Console\Command

## Knowledge Gaps
- **75 isolated node(s):** `$schema`, `name`, `type`, `description`, `laravel` (+70 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `User` connect `User` to `Illuminate\Http\RedirectResponse`, `Category`, `ProductTransaction`, `Product`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `ProductTransaction` connect `ProductTransaction` to `Illuminate\Http\RedirectResponse`, `Category`, `User`, `Product`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Why does `Product` connect `Product` to `Illuminate\Http\RedirectResponse`, `Category`, `ProductTransaction`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `User` (e.g. with `.quickDemo()` and `.store()`) actually correct?**
  _`User` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 7 inferred relationships involving `ProductTransaction` (e.g. with `.index()` and `.kaderDestroy()`) actually correct?**
  _`ProductTransaction` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `name`, `type` to the rest of the system?**
  _75 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Illuminate\Http\RedirectResponse` be split into smaller, more focused modules?**
  _Cohesion score 0.0559244126659857 - nodes in this community are weakly interconnected._