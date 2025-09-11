
    <header>
        <div class="container header-content">
            <div class="logo">
                <i class="fas fa-code-branch logo-icon"></i>
                <a href="{{route('home')}}" style="text-decoration: none; color: inherit;">
                    <span>{{$webSettings->site_title}}</span>
                </a>
            </div>
            <nav>
                <ul>
                    <li><a href="{{route('home')}}">Home</a></li>
                    <li><a href="{{route('features')}}">Features</a></li>
                    <li><a href="{{route('bloglist')}}" class="active">Blog</a></li>
                </ul>
            </nav>
        </div>
    </header>
