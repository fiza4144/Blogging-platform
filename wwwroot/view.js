document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');

    const loadingEl = document.getElementById('loading');
    const postDetailEl = document.getElementById('post-detail');
    const errorEl = document.getElementById('error');

    if (!postId) {
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
        errorEl.textContent = 'Post ID not specified';
        return;
    }

    try {
        const response = await fetch(`/api/posts/${postId}`);
        
        if (!response.ok) {
            throw new Error('Post not found');
        }

        const post = await response.json();
        loadingEl.style.display = 'none';
        postDetailEl.style.display = 'block';

        const date = new Date(post.createdAt);
        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        postDetailEl.innerHTML = `
            <a href="index.html" class="back-link">← Back to all posts</a>
            <h1>${escapeHtml(post.title)}</h1>
            <div class="post-meta">
                By ${escapeHtml(post.author)} • ${formattedDate}
            </div>
            <div class="post-content">${escapeHtml(post.content)}</div>
        `;

        document.title = `${post.title} - My Blog Platform`;
    } catch (error) {
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
        errorEl.textContent = 'Post not found or failed to load';
        console.error('Error fetching post:', error);
    }
});

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
