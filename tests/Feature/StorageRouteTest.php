<?php

test('storage route serves images directly from storage app public folder without symlink', function () {
    $path = storage_path('app/public/products/test_image.jpg');
    @mkdir(dirname($path), 0755, true);
    file_put_contents($path, 'dummy image content');

    $response = $this->get('/storage/products/test_image.jpg');

    $response->assertStatus(200);
    $response->assertHeader('Cache-Control', 'max-age=31536000, public');

    if (file_exists($path)) {
        unlink($path);
    }
});

test('storage route returns 404 for missing image', function () {
    $response = $this->get('/storage/products/non_existent_file.jpg');
    $response->assertStatus(404);
});
