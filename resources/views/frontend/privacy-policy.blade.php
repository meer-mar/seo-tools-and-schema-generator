
@extends('includes.web')

{{-- @section --}}
@section('content')

 <!-- Privacy Hero Section -->
   <section class="privacy-hero">
    <div class="container">
        <div class="hero-content">
            <h1>{{ $page->title }}</h1>
            <p>{!! $page->meta_desc !!}</p>
            <div class="last-updated">
                <i class="fas fa-calendar-alt"></i>
                Last updated: {{ $page->updated_at ? $page->updated_at->format('F j, Y') : 'N/A' }}
            </div>
        </div>
    </div>
</section>

<!-- Privacy Content -->
<section class="privacy-content">
    <div class="container">
        <div class="privacy-main">
            <div class="privacy-section" id="information-collection">
                <p>{!! $page->page_desc !!}</p>
            </div>
        </div>
    </div>
</section>

@endsection
