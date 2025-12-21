export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer>
            <div class="site-footer">
                <p>© {year} — Built with Preact</p>
                <nav class="footer-nav">
                    <a href="/">Home</a>
                    <a href="/404">404</a>
                </nav>
            </div>
        </footer>
    );
}
