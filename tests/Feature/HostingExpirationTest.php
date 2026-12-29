<?php

use App\Http\Middleware\CheckHostingExpiration;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

afterEach(function () {
    app()['env'] = 'testing';
});

function runHostingMiddleware(string $env, ?string $date, string $uri = '/'): Response
{
    app()['env'] = $env;
    config(['app.hosting_expiration_date' => $date]);

    $request = Request::create($uri, 'GET');

    return (new CheckHostingExpiration())->handle($request, fn () => response('OK', 200));
}

test('hosting expiration is disabled in local environment even with a past date', function () {
    $response = runHostingMiddleware('local', '2020-01-01', '/');

    expect($response->getStatusCode())->toBe(200)
        ->and($response->getContent())->toBe('OK');
});

test('hosting expiration is disabled in production when hosting_expiration_date is empty or null', function (?string $emptyDate) {
    $response = runHostingMiddleware('production', $emptyDate, '/');

    expect($response->getStatusCode())->toBe(200)
        ->and($response->getContent())->toBe('OK');
})->with([null, '', '   ']);

test('hosting expiration redirects to perpanjang-hosting in production when date has passed', function () {
    $response = runHostingMiddleware('production', '2020-01-01', '/');

    expect($response->isRedirect(route('hosting.expired')))->toBeTrue();
});

test('hosting expiration allows access in production when date is in the future', function () {
    $response = runHostingMiddleware('production', now()->addDays(10)->toDateString(), '/');

    expect($response->getStatusCode())->toBe(200)
        ->and($response->getContent())->toBe('OK');
});

test('perpanjang-hosting redirects to home when hosting expiration is disabled or not expired', function () {
    $localResponse = runHostingMiddleware('local', '2020-01-01', '/perpanjang-hosting');
    $emptyProdResponse = runHostingMiddleware('production', null, '/perpanjang-hosting');

    expect($localResponse->isRedirect(route('home')))->toBeTrue()
        ->and($emptyProdResponse->isRedirect(route('home')))->toBeTrue();
});
