const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

function renderPost(postData, index){
    return `
            <section>
                <div class="user-info">
                    <img class="avatar" src="${postData.avatar}" alt="potrait of ${postData.name}">
                    <div class="user-content">
                        <p class="bold-text">${postData.name}</p>
                        <p>${postData.location}</p>
                    </div>
                </div>
                <img class="post-image" src="${postData.post}" alt="an image post made by ${postData.name}">
                <div class="post-body">
                    <ul class="icon-container">
                        <li><img class="icons" id="heart-icon" alt="like button" src="images/icon-heart.png" data-index="${index}"></li>
                        <li><img class="icons" src="images/icon-comment.png"></li>
                        <li><img class="icons" src="images/icon-dm.png"></li>
                    </ul>

                    <p class="bold-text" data-index="${index}">${postData.likes} likes</p>
                    <p><span class="bold-text">${postData.username}</span>${postData.comment}</p>
                </div>
            </section>`;
}

function renderAllPosts(){
    const mainEl = document.querySelector('main')
    mainEl.innerHTML = posts.map((post, index) => renderPost(post, index)).join('');
    addLikeListeners();
}

function addLikeListeners(){
    const heartIcon = document.querySelectorAll("#heart-icon");
    
    heartIcon.forEach(heart => {
        heart.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'))
            handleLike(index);
        })   
    });

    function handleLike(index){
        posts[index].likes++;

        let likesElement = document.querySelector(`p[data-index="${index}"]`)
        likesElement.textContent = `${posts[index].likes} likes`;
    }
}


renderAllPosts()
