document.addEventListener('DOMContentLoaded', async () => {
    const loadingEl = document.getElementById('loading');
    const postsContainer = document.getElementById('posts-container');

    try {
        const response = await fetch('/api/posts');
        if (!response.ok) {
            throw new Error('Failed to fetch posts');
        }

        const posts = await response.json();
        loadingEl.style.display = 'none';

        if (posts.length === 0) {
            postsContainer.innerHTML = '<p style="text-align: center; color: #888; padding: 2rem;">No blog posts yet. Create your first post!</p>';
            return;
        }

        posts.forEach(post => {
            const postCard = createPostCard(post);
            postsContainer.appendChild(postCard);
        });
    } catch (error) {
        loadingEl.textContent = 'Error loading posts. Please try again later.';
        loadingEl.style.color = '#c62828';
        console.error('Error fetching posts:', error);
    }
});

function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'post-card';
    card.onclick = () => window.location.href = `view.html?id=${post.id}`;

    const date = new Date(post.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    card.innerHTML = `
        <h2>${escapeHtml(post.title)}</h2>
        <div class="post-meta">
            By ${escapeHtml(post.author)} • ${formattedDate}
        </div>
        <p>${escapeHtml(post.excerpt)}</p>
        <span class="read-more">Read more →</span>
    `;

    return card;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
