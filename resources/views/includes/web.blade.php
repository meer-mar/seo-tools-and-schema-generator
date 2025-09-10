<!DOCTYPE html>
<html lang="en">

<head>
    <link rel="shortcut icon" href="" type="image/x-icon">
    <meta charset="UTF-8">
    {{-- <title>
        @isset($page['page_name'])
            {{ $page['page_name'] }}
        @endisset
    </title> --}}
    {{-- <title>{{ $page->page_name ?? '' }}</title> --}}

    {!! SEOMeta::generate() !!}
    {!! OpenGraph::generate() !!}
    {!! Twitter::generate() !!}

    @if (!empty($schemaMarkup))
        <script type="application/ld+json">
            {!! $schemaMarkup !!}
        </script>
    @endif

    @if (!empty($breadcrumbsMarkup))
        <script type="application/ld+json">
            {!! $breadcrumbsMarkup !!}
        </script>
    @endif

    @if (!empty($courseSchemaMarkup))
        <script type="application/ld+json">
            {!! $courseSchemaMarkup !!}
        </script>
    @endif
    <meta content="width=device-width, initial-scale=1, maximum-scale=1, shrink-to-fit=no" name="viewport">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">


    <link rel="stylesheet" href="{{ asset('assets/main.css') }}">

</head>

<body>

        @include('includes.header')
        @yield('content')
        @include('includes.footer')
    <div class="toast" id="toast"></div>

        <script src="{{ asset('assets/main.js') }}"></script>


</body>

</html>
