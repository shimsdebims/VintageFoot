function showSignUpForm() {
    document.body.innerHTML = `
    <div id="header">
        <h1 class="logo"><img src="./foot4.png" alt="logo" style="float:left;width:27%;height:27%;"></h1>
        <h2 class="slogan">Share your vintage jerseys</h2>
    </div>
    <div class="login-container">
        <div id="signup-form" style="display: block;">
            <h2><i class="fas fa-user"></i> Sign Up</h2>
            <form id="signup-form-content">
            <label for="Username">Username:</label>
            <input type="text" id="Username" name="Username" required><br>
            <div class="validation-message" id="username-error"></div>
            
            <label for="Email">Email:</label>
            <input type="email" id="Email" name="Email" required><br>
            <div class="validation-message" id="email-error"></div>
            
            <label for="Password">Password:</label>
            <input type="password" id="Password" name="Password" required><br>
            <div class="validation-message" id="password-error"></div>
            
            <label for="confirm-password">Confirm Password:</label>
            <input type="password" id="confirm-password" name="confirm-password" required><br><br>
            <div class="validation-message" id="confirm-password-error"></div>
            
                </form>
                <a onclick="signUp()"><button class="login-button">Sign up</button></a>
                <p>If you have an account already, <a href="#" onclick="showSignInForm()">log in</a>.</p></div>
     </div>
    <div class="footer">
        <p>&copy; 2024 VintageFoot. All rights reserved. </p>
    </div>
                
`
}

function showSignInForm() {
    document.body.innerHTML = `
    <div id="header" >
    <h1 class="logo"><img src="./foot4.png" alt="logo" style="float:left;width:27%;height:27%;" ></h1>
    <h2 class="slogan">Share your vintage jerseys</h2>
</div>
<div class="login-container">
    <div class="login-form">
        <h2><i class="fas fa-user"></i> Login</h2>
        <form>
            <div class="input-container">
                <label for="Username">Username:</label>
                <input type="text" id="Username" name="Username" required>
            </div>
            <div class="input-container">
                <label for="Password">Password:</label>
                <input type="password" id="Password" name="Password" required>
            </div>
            <div class="validation-message" id="login-error"></div>
        </form>
        <a onclick="login()"><button class="login-button">Log In</button></a>
        <p>If you don't have an account already, <a href="#" onclick="showSignUpForm()">sign up</a>.</p></div>
        </div>
        <div class="footer">
        <p>&copy; 2024 VintageFoot. All rights reserved. </p>
    </div>
                
`
}

function showHomePage(responseJSON) {
    const loginCheck = responseJSON;
    newContent = ` 
    <div class="grid-container">
    <div class="header" onclick="getPosts()">
        <h1 class="homelogo"><img src="./foot15.png" alt="logo" style="float:left;width:4%;height:4%;"></h1>

        <h2 class="slogan">Share your vintage jerseys</h2>
        <div class="search-bar">
            <input type="text" placeholder="Search posts..." class="searchTerm">
            <button type="submit" onclick="searchPosts()"><i class="fas fa-search"></i></button>
        </div>

    </div>

    <!-- Left column with icons and labels -->
    <div class="left">
        <div class="icon-label" onclick="getPosts()">
            <i class="fas fa-home"></i>
            <span>Home</span>
        </div>
        <div class="icon-label" onclick="showPostSection()">
            <i class="fas fa-plus-circle"></i>
            <span>Post</span>
        </div>
        <div class="icon-label" onclick="getPosts('all')">
            <i class="fas fa-compass"></i>
            <span>Discover</span>
        </div>
        <div class="icon-label">
            <i class="fas fa-envelope"></i>
            <span>Messages</span>
        </div>
        <div class="icon-label">
            <i class="fas fa-user"></i>
            <span>Profile</span>
        </div>
        <div class="icon-label" onclick="logout()">
            <i class="fas fa-sign-out-alt"></i>
            <span>Logout</span>
        </div>
    </div>

    <!-- Middle column with post section -->
    <div class="middle">

        <div style="height:845px;" class="genPosts">

        </div>
    </div>
    <div class="right">
        <div class="search-box">
            <input type="text" placeholder="Search users..." class= "searchUser"/>
            <button class="search-btn"><i class="fas fa-search" onclick= "searchUsers()"></i></button>
        </div>
        <h3 class="user-title">Users</h3>
        <div class="user-list">
        </div>
</div>


</div>  
`;
    if (loginCheck.login == true) {
        document.body.innerHTML = newContent;
        getPosts();
        getUsers();
    }
    else {
        showSignInForm();
    }

}
async function showUsers(data) {
    const userContainer = document.querySelector(".user-list");
    let postData = data;
    let postHTML = ``;
    for (let data of postData) {
        let followStatus = await getFollowings(data.username);

        postHTML += ` 
        <div class="user-item">
            <span class="username">${data.username}</span>
            <button class="follow-btn" data-username="${data.username}" onclick="toggleFollow('${data.username}')">${followStatus}</button>
        </div>
        `;
    }
    userContainer.innerHTML = postHTML;
}
function showPostSection() {
    // Create a div to overlay the initial page
    const overlay = document.createElement('div');
    overlay.classList.add('overlay');

    // Create the post section
    const postSection = document.createElement('div');
    postSection.classList.add('post-section');
    postSection.innerHTML = `
        <button class="close-btn" onclick="closePostSection()">&times;</button>
        <form>
            <label for="fileInput" id="status">
                <i class="fas fa-image"></i> Upload Picture
            </label>
            <input id="fileInput" type="file" accept="image/*">

            <div class="sec">
                <input id="jerseyYear" type="text" placeholder="Year of the jersey">
                <input id="team" type="text" placeholder="Team">
                <select id="kits">
                    <option value="" disabled selected>Select kit</option>
                    <option value="Home Kit">Home Kit</option>
                    <option value="Away Kit">Away Kit</option>
                    <option value="3rd Kit">3rd Kit</option>
                </select>
            </div>
            <textarea id="caption" placeholder="Write a caption..."></textarea>
            <button class="postButton" onclick="uploadFile()" type="submit">Post</button>
        </form>
    `;

    // Append the post section to the overlay
    overlay.appendChild(postSection);

    // Append the overlay to the body
    document.body.appendChild(overlay);
    document.querySelector('.grid-container').classList.add('blurred');

}

function closePostSection() {
    // Remove the overlay
    document.querySelector('.overlay').remove();
    document.querySelector('.grid-container').classList.remove('blurred');
}


async function login() {
    try {
        resetValidation();
        // Get login data
        const loginUsername = document.querySelector("#Username").value;
        const loginPassword = document.querySelector("#Password").value;

        // Convert to JSON
        const userJSON = JSON.stringify({ username: loginUsername, password: loginPassword });

        // Fetch request
        const response = await fetch("/M00892631/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: userJSON
        });

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse response data as JSON
        const data = await response.json();
        if (data.login == 'true') {
            // Output the result
            console.log("User logged in successfully");
            // Call login check function after login
            loginCheck();
        }
        else if(data.login == 'false'){
            console.log("User failed to register");
            displayValidationError(data.message, data.errorId);
            return;
        }
    } catch (error) {
        // Handle errors
        console.error("Error:", error);
    }
}


async function signUp() {
    try {
        // Reset previous validation errors and styles
        resetValidation();

        // Get user data
        const userName = document.querySelector("#Username").value;
        const userEmail = document.querySelector("#Email").value;
        const userPassword = document.querySelector("#Password").value;
        const confPassword = document.querySelector("#confirm-password").value;

        // Validate email format
        if (!validateEmail(userEmail)) {
            displayValidationError("Email must be in valid format", "Email");
            return;
        }

        // Validate password
        if (!validatePassword(userPassword)) {
            displayValidationError("Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character.", "Password");
            return;
        }

        // Validate password confirmation
        if (userPassword !== confPassword) {
            displayValidationError("Passwords do not match", "confirm-password");
            return;
        }

        // Convert to JSON
        const userJSON = JSON.stringify({ username: userName, email: userEmail, password: userPassword });

        // Fetch request
        const response = await fetch("/M00892631/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: userJSON
        });

        const result = await response.json();
        if (result.userExists == 'false') {
            // Output the result
            console.log("User added successfully");

            // Call login function after signup
            login();
        }
        else if(result.userExists == 'true'){
            console.log("User failed to register");
            displayValidationError("Username already in use", "Username");
            return;
        }


    } catch (error) {
        // Handle errors
        console.error("Error:", error);
    }
}

// Function to display validation error
function displayValidationError(message, inputId) {
    const errorElement = document.createElement('div');
    errorElement.className = 'validation-error';
    errorElement.innerText = message;
    const inputElement = document.getElementById(inputId);
    inputElement.parentNode.insertBefore(errorElement, inputElement.nextSibling);
    inputElement.style.borderColor = 'red';
}

// Function to reset validation errors and styles
function resetValidation() {
    const errorElements = document.querySelectorAll('.validation-error');
    errorElements.forEach(element => {
        element.parentNode.removeChild(element);
    });
    const inputElements = document.querySelectorAll('input');
    inputElements.forEach(element => {
        element.style.borderColor = '';
    });
}

// Function to validate email format
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to validate password format
function validatePassword(password) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
}

//Loads cats from cat web service
async function getUsers() {
    try {
        // Fetch request
        const response = await fetch("/M00892631/getUsers");

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse response data as text
        const responseData = await response.json();
        showUsers(responseData);
        console.log("Success:", responseData);
    } catch (error) {
        // Handle errors
        console.error("Error:", error);
    }
}

//Loads cats from cat web service
async function loginCheck() {
    try {
        // Fetch request
        const response = await fetch("/M00892631/checklogin");

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse response data as text
        const responseData = await response.json();

        // Output the result
        console.log("Success:", responseData);
        showHomePage(responseData);
    } catch (error) {
        // Handle errors
        console.error("Error:", error);
    }
}


//Uploads the selected file to the server
async function uploadFile() {
    try {
        const kits = document.querySelector("#kits").value;
        const jersey_Year = document.querySelector("#jerseyYear").value;
        const jerseyTeam = document.querySelector("#team").value;
        const postCaption = document.querySelector("#caption").value;
        const serverResponse = document.getElementById("status");
        serverResponse.innerHTML = "";

        const postJSON = JSON.stringify({ kit: kits, year: jersey_Year, team: jerseyTeam, caption: postCaption });

        const fileArray = document.getElementById("fileInput").files;
        if (fileArray.length !== 1) {
            serverResponse.innerHTML = `<i class="fas fa-image"></i> Upload Picture`;
            return;
        }

        const formData = new FormData();
        formData.append('myFile', fileArray[0]);
        formData.append('postData', postJSON);

        const response = await fetch('/M00892631/upload', {
            method: 'POST',
            body: formData
        });

        const responseData = await response.json();

        if ("error" in responseData)
            serverResponse.innerHTML = responseData.error;
        else
            serverResponse.innerHTML = `<i class="fas fa-image"></i> Picture uploaded successfully`;
    } catch (error) {
        console.error("Error:", error);
    }
}
let text = ''
async function getPosts(condition) {
    try {
        let url;
        if (condition === "all") {
            url = "/M00892631/posts";
            text = 'all';
        } else {
            url = "/M00892631/follow_posts";
            text = 'home'
        }
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const postData = await response.json();
        showPosts(postData);
    } catch (error) {
        console.error("Error:", error);
    }
}


async function showPosts(data) {
    const postsContainer = document.querySelector(".genPosts");
    let postData = data;
    let postHTML = ``;
    for (let data of postData) {
        // Get like status
        let likeStatus = await getlikes(data._id);
        let followStatus = await getFollowings(data.username);

        // Determine heart icon style and color based on like status
        let heartIconClass;
        let heartIconColor;
        if (likeStatus.likeStatus == "true") {
            heartIconClass = 'fas'; // Solid heart
            heartIconColor = '#dd7973'; // Red color
        } else {
            heartIconClass = 'far'; // Regular heart
            heartIconColor = '#ccc'; // Gray color
        }

        postHTML += ` 
            <div class="post-container">          
                <p class="user">${data.username}</p>
                <button class="follow-btn" data-username="${data.username}" onclick="toggleFollow('${data.username}')">${followStatus}</button>
                <div class="post-image">
                    <img src='${data.filePath}' alt="Post Image">
                </div>
                <div class="post-actions">
                    <div class="likes"><i class="${heartIconClass} fa-heart" style="color: ${heartIconColor}" onclick="toggleLike(this, '${data._id}')"></i><span class="likeNumber" data-post="${data._id}">${likeStatus.likeNumber}</span></div>
                    <div class="comments"><i class="far fa-comment"></i> 20</div>
                    <div class="shares"><i class="fas fa-share"></i> 10</div>
                </div>
                <div class="caption">
                    <p class="time">${data.date} ${(data.time).slice(0, -6)} ${(data.time).slice(-3)}</p>
                    <p><span style="font-weight: bold; font-size: 18px;">${data.username}</span> ${data.caption} #${(data.team).replace(/\s/g, '')} #${data.year} #${(data.kit).replace(/\s/g, '')}</p>
                </div>
            </div>`;
    }
    postsContainer.innerHTML = postHTML;
}


async function logout() {
    try {
        const response = await fetch("/M00892631/logout");
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const responseData = await response.json();
        console.log("Success:", responseData);
        showHomePage(responseData);
    } catch (error) {
        console.error("Error:", error);
    }
}
async function getFollowings(username) {
    let followStatus = 'Follow';

    try {
        const response = await fetch("/M00892631/getFollowings");

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const followings = await response.json();

        for (let following of followings) {
            if (following.followedUser === username) {
                followStatus = 'Following';
                break; // No need to continue searching
            }
        }

        return followStatus;
    } catch (error) {
        console.error(error);
        throw error;
    }
}


function toggleFollow(username) {
    const followButton = document.querySelector(`.follow-btn[data-username="${username}"]`);
    if (followButton.innerText === 'Follow') {
        followUser(username);
    } else {
        unfollowUser(username);
    }
}
async function followUser(username) {
    const url = '/M00892631/follow';
    const data = { followedUser: username };
    await follow(url, data);
    if (text == 'home') { getPosts() }
}
async function unfollowUser(username) {
    const url = '/M00892631/unfollow';
    const data = { followedUser: username };
    await follow(url, data);
    if (text == 'home') { getPosts() }
}
async function follow(url, data) {
    try {
        // Convert to JSON
        const followJSON = JSON.stringify(data);

        // Fetch request
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: followJSON
        });

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Output the result
        console.log(`Success: ${await response.text()}`);
        if (url == '/follow') {
            console.log('User followed successfully.');
        } else {
            console.log('User unfollowed successfully.');
        }

        // Update follow button text and class
        const followButton = document.querySelectorAll(`.follow-btn[data-username="${data.followedUser}"]`);
        followButton.forEach(button => {
            if (button.innerText === 'Follow') {
                button.innerText = 'Following';
                button.classList.add('following');
            } else {
                button.innerText = 'Follow';
                button.classList.remove('following');
            }
        });
    } catch (error) {
        // Handle errors
        console.error("Error:", error);
    }
}

async function toggleLike(heartIcon, post_id) {
    let likeStatus = await getlikes(post_id);
    // Toggle heart icon style
    heartIcon.classList.toggle('fas'); // Add 'fas' class to make heart solid
    heartIcon.classList.toggle('far'); // Remove 'far' class to make heart regular

    // Toggle heart icon color
    if (heartIcon.classList.contains('fas')) {
        heartIcon.style.color = '#dd7973'; // Liked color
        likeStatus.likeNumber++;
    } else {
        heartIcon.style.color = '#ccc'; // Unliked color
        likeStatus.likeNumber--;
    }


    if (heartIcon.classList.contains('fas')) {
        postlikes('like', post_id);
    } else {
        postlikes('unlike', post_id);
    }
    const likeNumberElement = document.querySelector(`.likeNumber[data-post="${post_id}"]`);
    if (likeNumberElement) {
        likeNumberElement.textContent = likeStatus.likeNumber;
    }
    else {
        console.error('Element class not found.');
    }
}
async function postlikes(likeStatus, post_id) {
    try {
        // Convert to JSON
        const likeJSON = JSON.stringify({ status: likeStatus, postId: post_id });

        // Fetch request
        const response = await fetch("/like", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: likeJSON
        });

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Output the result
        console.log(`Success: ${await response.text()}`);
    } catch (error) {
        // Handle errors
        console.error("Error:", error);
    }
}
async function getlikes(post_id) {
    try {
        // Fetch request
        const response = await fetch(`/M00892631/getlikes/${post_id}`);

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const likesData = await response.json();

        // Return the likes data
        return likesData;
    } catch (error) {
        // Handle errors
        console.error("Error:", error);
        return null;
    }
}
async function searchPosts() {
    const term = document.querySelector(".searchTerm").value;
    try {
        // Fetch request
        const response = await fetch(`/M00892631/searchPosts/${term}`);

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse response data as text
        const responseData = await response.json();
        showPosts(responseData);
    } catch (error) {
        // Handle errors
        console.error("Error:", error);
    }
}
async function searchUsers() {
    const user = document.querySelector(".searchUser").value;
    try {
        // Fetch request
        const response = await fetch(`/M00892631/searchUsers/${user}`);

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse response data as text
        const responseData = await response.json();
        showUsers(responseData);
    } catch (error) {
        // Handle errors
        console.error("Error:", error);
    }
}

document.addEventListener('DOMContentLoaded', function () {
    loginCheck();
});