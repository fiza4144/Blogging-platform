document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('create-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Publishing...';

        const title = document.getElementById('title').value.trim();
        const author = document.getElementById('author').value.trim();
        const content = document.getElementById('content').value.trim();

        if (!title || !author || !content) {
            alert('Please fill in all fields');
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            return;
        }

        const newPost = {
            title: title,
            author: author,
            content: content
        };

        try {
            const response = await fetch('/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newPost)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to create post');
            }

            const createdPost = await response.json();
            alert('Blog post published successfully!');
            window.location.href = `view.html?id=${createdPost.id}`;
        } catch (error) {
            console.error('Error creating post:', error);
            alert(error.message || 'Failed to publish post. Please try again.');
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
});
