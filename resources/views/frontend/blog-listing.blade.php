@extends('includes.web')

{{-- @section --}}
@section('content')
    <!-- Blog Header -->
    <section class="blog-header">
        <div class="container">
            <div class="header-content">
                <div class="header-text">
                    <h1>{{ $webSettings->site_title }} Blog</h1>
                    <p>Latest news, tutorials, and insights about schema markup and SEO</p>
                </div>
                <div class="header-search">
                    <div class="search-wrapper">
                        <form action="{{ route('bloglist') }}" method="GET">
                            <input type="text" name="search" id="header-search-input" placeholder="Search articles..."
                                value="{{ request('search') }}">
                            <button type="submit" class="search-btn">
                                <i class="fas fa-search"></i>
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    </section>
    <style>
        .category-tag {
            background: #eef2ff;
            color: #4f46e5;
            padding: 6px 15px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-block;
            margin: 5px;
            text-align: center;
        }

        .category-tag a {
            text-decoration: none;
            color: inherit;
            /* keeps parent text color */
            display: block;
        }

        .category-tag:hover,
        .category-tag.active {
            background: #4f46e5;
            color: #fff;
        }

        .category-tag.active a {
            color: #fff;
            /* make link text white when active */
        }
    </style>
    <!-- Blog Content -->
    <section class="blog-container">


        <div class="blog-categories">
            {{-- All Categories --}}
            <div class="category-tag {{ empty($categorySlug) ? 'active' : '' }}">
                <a href="{{ route('bloglist') }}" data-category="all">All</a>
            </div>

            {{-- Loop Categories --}}
            @foreach ($categories as $cat)
                <div class="category-tag {{ $categorySlug === $cat->slug ? 'active' : '' }}">
                    <a href="{{ route('bloglist.category', $cat->slug) }}" data-category="{{ $cat->slug }}">
                        {{ $cat->title }}
                    </a>
                </div>
            @endforeach
        </div>

        <!-- Results Count -->
        <div class="results-count">
            Showing <span id="showing-count">{{ $blogs->count() }}</span> of
            <span id="total-count">{{ $blogs->total() }}</span> articles
        </div>

        <!-- Blog Grid -->
        <div class="blog-grid" id="blog-grid">
            @forelse ($blogs as $blog)
                <article class="blog-card" data-category="{{ $blog->category->slug ?? 'uncategorized' }}">
                    <div class="blog-image"
                        style="background-image: url('{{ $blog->image ? asset('storage/' . $blog->image) : asset('images/default-blog.jpg') }}');">
                    </div>
                    <div class="blog-content">
                        <div class="blog-date">{{ $blog->created_at->format('F d, Y') }}</div>
                        <h3 class="blog-title">{{ $blog->title }}</h3>
                        <p class="blog-excerpt">{{ $blog->excerpt }}</p>
                        <a href="{{ route('blogshow', $blog->slug) }}" class="read-more">
                            Read More <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </article>
            @empty
                <p>No blog articles found.</p>
            @endforelse
        </div>



        <!-- Pagination -->
        @if ($blogs->hasPages())
            <div class="pagination">
                {{-- Previous Page --}}
                @if ($blogs->onFirstPage())
                    <button class="pagination-btn" disabled>
                        <i class="fas fa-chevron-left"></i> Previous
                    </button>
                @else
                    <a href="{{ $blogs->previousPageUrl() }}" class="pagination-btn">
                        <i class="fas fa-chevron-left"></i> Previous
                    </a>
                @endif

                {{-- Page Numbers --}}
                <div class="page-numbers">
                    @foreach ($blogs->links()->elements[0] ?? [] as $page => $url)
                        @if ($page == $blogs->currentPage())
                            <div class="page-number active">{{ $page }}</div>
                        @else
                            <a href="{{ $url }}" class="page-number">{{ $page }}</a>
                        @endif
                    @endforeach
                </div>

                {{-- Next Page --}}
                @if ($blogs->hasMorePages())
                    <a href="{{ $blogs->nextPageUrl() }}" class="pagination-btn">
                        Next <i class="fas fa-chevron-right"></i>
                    </a>
                @else
                    <button class="pagination-btn" disabled>
                        Next <i class="fas fa-chevron-right"></i>
                    </button>
                @endif
            </div>
        @endif

    </section>
@endsection
{{--  --}}
