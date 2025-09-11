@extends('includes.web')

{{-- @section --}}
@section('content')
    <!-- Blog Post Hero -->
    <section class="blog-post-hero">
        <div class="hero-content">
            <div class="hero-breadcrumb">
                <a href="{{ route('home') }}">Home</a>
                <span class="hero-breadcrumb-separator">/</span>
                <a href="{{ route('bloglist') }}">Blog</a>
                <span class="hero-breadcrumb-separator">/</span>
                <span>{{ $article->title }}</span>
            </div>

            <span class="post-category">
                {{ $article->category->title ?? 'Uncategorized' }}
            </span>

            <h1 class="post-title">{{ $article->title }}</h1>

            <div class="post-meta">
                <span class="post-meta-item">
                    <i class="far fa-calendar-alt"></i>
                    {{ $article->created_at->format('F d, Y') }}
                </span>
                <span class="post-meta-item">
                    <i class="far fa-clock"></i>
                    {{ round(str_word_count(strip_tags($article->content)) / 200) }} min read
                </span>
                <span class="post-meta-item">
                    <i class="far fa-eye"></i>
                    {{ number_format($article->views) }} views
                </span>
            </div>
        </div>
    </section>
    <!-- Article Content -->
    <main class="article-container">
        <div class="article-header">
            <a href="{{ route('bloglist') }}" class="back-to-blog">
                <i class="fas fa-arrow-left"></i>
                Back to Blog
            </a>
        </div>
        {{-- Featured Image --}}
        @if ($article->image)
            <img src="{{ asset('storage/' . $article->image) }}" alt="{{ $article->title }}" class="post-featured-image">
        @endif
        {{-- Blog Content --}}
        <article class="post-content">
            {!! $article->description !!}
        </article>

        <!-- Author Bio -->
        <div class="author-card">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="John Doe" class="author-avatar">
            <div class="author-info">
                <h4>John Doe</h4>
                <span class="author-title">Senior SEO Specialist</span>
                <p class="author-bio">John is a digital marketing expert with over 10 years of experience in SEO and
                    content strategy. He specializes in technical SEO and data-driven marketing.</p>
                <div class="social-links">
                    <a href="#" class="social-link" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                    <a href="#" class="social-link" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a href="#" class="social-link" aria-label="Website"><i class="fas fa-globe"></i></a>
                </div>
            </div>
        </div>

        <!-- Post Navigation -->
        <div class="post-navigation">
            <a href="#" class="nav-link prev">
                <i class="fas fa-arrow-left"></i>
                <span>Previous Post</span>
            </a>
            <a href="#" class="nav-link next">
                <span>Next Post</span>
                <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    </main>
@endsection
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
<img id="post-cover" class="post-cover" src="{{ asset('storage/' . $article->image) }}" alt="{{ $article->title }}">

{{-- Content --}}
<article class="post-content" id="post-content">
    {!! $article->description !!}
</article>
