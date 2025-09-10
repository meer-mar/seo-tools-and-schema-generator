@extends('includes.web')

{{-- @section --}}
@section('content')
    <div class="post-header">
    {{-- Breadcrumb --}}
    <div class="breadcrumb">
        <a href="{{ route('bloglist') }}" style="color:var(--secondary); text-decoration:none;">Blog</a> /
        <span id="post-category">{{ $article->category->title ?? 'Uncategorized' }}</span>
    </div>

    {{-- Title --}}
    <h1 class="post-title" id="post-title">{{ $article->title }}</h1>

    {{-- Meta --}}
    <div class="post-meta">
        <span id="post-date">
            <i class="far fa-calendar"></i> {{ $article->created_at->format('M Y') }}
        </span>
        <span id="post-read">
            <i class="far fa-clock"></i> 6 min
        </span>
    </div>
</div>

{{-- Cover Image --}}
<img id="post-cover" class="post-cover"
     src="{{ asset('storage/' . $article->image) }}"
     alt="{{ $article->title }}">

{{-- Content --}}
<article class="post-content" id="post-content">
    {!! $article->description !!}
</article>

@endsection
