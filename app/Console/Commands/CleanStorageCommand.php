<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

class CleanStorageCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'storage:clean 
                            {--seed : Run php artisan migrate:fresh --seed after cleaning storage}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Clean all uploaded files in storage/app/public, clear logs, and clear framework caches';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $this->info('🧹 Memulai proses pembersihan storage aplikasi SI PKK & UP2K...');

        // 1. Clean uploaded files in storage/app/public
        $publicStoragePath = storage_path('app/public');

        if (File::exists($publicStoragePath)) {
            $directories = File::directories($publicStoragePath);
            $deletedFilesCount = 0;

            foreach ($directories as $directory) {
                $dirName = basename($directory);
                $files = File::allFiles($directory);

                foreach ($files as $file) {
                    if ($file->getFilename() !== '.gitignore') {
                        File::delete($file->getPathname());
                        $deletedFilesCount++;
                    }
                }

                $this->line("  ✓ Subfolder cleared: storage/app/public/{$dirName}");
            }

            // Clean direct files in public storage root
            $rootFiles = File::files($publicStoragePath);
            foreach ($rootFiles as $file) {
                if ($file->getFilename() !== '.gitignore') {
                    File::delete($file->getPathname());
                    $deletedFilesCount++;
                }
            }

            $this->info("✅ Berhasil menghapus {$deletedFilesCount} file unggahan dari storage/app/public.");
        }

        // 2. Clean Laravel Log Files
        $logPath = storage_path('logs');
        if (File::exists($logPath)) {
            $logFiles = File::files($logPath);
            $deletedLogsCount = 0;

            foreach ($logFiles as $logFile) {
                if ($logFile->getFilename() !== '.gitignore') {
                    File::delete($logFile->getPathname());
                    $deletedLogsCount++;
                }
            }

            $this->info("✅ Berhasil membersihkan {$deletedLogsCount} file log di storage/logs.");
        }

        // 3. Clear Framework Caches
        $this->info('🔄 Membersihkan cache framework (cache, view, route, config)...');
        $this->call('cache:clear');
        $this->call('view:clear');
        $this->call('route:clear');
        $this->call('config:clear');

        // 4. If --seed option is passed
        if ($this->option('seed')) {
            $this->info('🌱 Menjalankan migrasi ulang database & seeder...');
            $this->call('migrate:fresh', ['--seed' => true]);
        }

        $this->newLine();
        $this->info('✨ Pembersihan storage selesai 100%! Aplikasi bersih dan siap digunakan.');

        return Command::SUCCESS;
    }
}
