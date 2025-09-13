 <section class="hero">
        <div class="floating-icons">
            <div class="floating-icon"><i class="fas fa-cogs"></i></div>
            <div class="floating-icon"><i class="fas fa-robot"></i></div>
            <div class="floating-icon"><i class="fas fa-file-code"></i></div>
            <div class="floating-icon"><i class="fas fa-download"></i></div>
            <div class="floating-icon"><i class="fas fa-magic"></i></div>
            <div class="floating-icon"><i class="fas fa-template"></i></div>
        </div>

        <div class="shape-3d"></div>
        <div class="shape-3d"></div>

        <div class="container hero-content">
            <h1>{{$page->title}}</h1>
            <p>{!!$page->page_desc!!}</p>
            <button class="btn btn-primary" onclick="document.querySelector('.main-tools').scrollIntoView()">Start Generating</button>
        </div>
    </section>
