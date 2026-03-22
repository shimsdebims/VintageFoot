//Import the express and body-parser modules
const express = require('express');
const bodyParser = require('body-parser');
const expressSession = require('express-session')
const Database = require('./public/db');
const fileUpload = require('express-fileupload');

//The express module is a function. When it is executed it returns an app object
const app = express();

//Set up Express to use body-parser with JSON formatted data.
app.use(bodyParser.json());

app.use(
    expressSession({
        secret: 'secret',
        cookie: { maxAge: 5 * 60 * 1000 },
        resave: false,
        saveUninitialized: true
    })

);

app.use(fileUpload());

const db = new Database('vintageFoot');

//Set up express to serve static files from the directory called 'public'
app.use('/M00892631', express.static('public'));



db.connect()
    .then(() => {
        app.post('/M00892631/register', async (request, response) => {
            const collectionName = 'users'
            let dataToSave = request.body;
            try {
                let userExists = 'false';
                let query = { username: dataToSave.username };
                const username = await db.find(collectionName, query);
                if (!username) {
                    await db.insertData(collectionName, dataToSave);
                    response.send({ "userExists": userExists });
                }
                else {
                    userExists = 'true';
                    response.send({ "userExists": userExists });
                }
            } catch (error) {
                response.send('Failed to insert data');
            }

        });
        app.post('/M00892631/login', async (request, response) => {
            const collectionName = 'users';
            let dataToLog = request.body
            try {
                let userlogin = await db.find(collectionName);
                let userfound = false;
                let message = '';
                let errorInput='';
                for (let user of userlogin) {
                    if (user.username == dataToLog.username) {
                        if (user.password == dataToLog.password) {
                            request.session.username = user.username;
                            userfound = true;
                            break;
                        }
                        else {
                            message = 'Wrong password! ';
                            errorInput='Password';
                            break;
                        }
                    }
                    else{
                        message = 'Username not found! ';
                        errorInput='Username';
                    }
                }
                if (userfound) {
                    response.send('{"login":"true"}');
                }
                else {
                    response.send(`{"login": "false", "message":"${message}Failed to login.", "errorId":"${errorInput}"}`);
                }
            }
            catch (error) {
                response.send('Failed to login');
            }
        })
        app.post('/M00892631/follow', async (request, response) => {//Adds a new cat
            //Store cat
            const collectionName = 'followings';
            let dataToSave = request.body;
            try {
                dataToSave.followingUser = request.session.username;
                await db.insertData(collectionName, dataToSave);
                //Send response
                response.send({ "name": dataToSave });
            } catch (error) {
                response.send('Failed to insert data');
            }

        });
        app.post('/M00892631/unfollow', async (request, response) => {//Adds a new cat
            //Store cat
            const collectionName = 'followings';
            let dataToSave = request.body;
            try {
                dataToSave.followingUser = request.session.username;
                await db.delete(collectionName, dataToSave);
                //Send response
                response.send({ "name": dataToSave });
            } catch (error) {
                response.send('Failed to insert data');
            }

        });
        app.post('/M00892631/like', async (request, response) => {//Adds a new cat
            //Store cat
            const collectionName = 'likes';
            let likes = request.body;
            let dataToSave = { likingUser: request.session.username };
            try {
                if (likes.status == 'like') {
                    dataToSave.postId = likes.postId;
                    await db.insertData(collectionName, dataToSave);
                }
                else {
                    dataToSave.postId = likes.postId;
                    await db.delete(collectionName, dataToSave);
                }
                //Send response
                response.send({ "name": dataToSave });
            } catch (error) {
                response.send('Failed to insert data');
            }

        });
        app.get('/M00892631/checklogin', async (request, response) => {
            if (!('username' in request.session))
                response.send('{"login":false}');

            else {
                response.send('{"login":true, "email": "' + request.session.username + '"}');
            }
        })
        app.get('/M00892631/logout', async (request, response) => {
            request.session.destroy(err => {
                if (err) {
                    response.send('{"error": ' + JSON.stringify(err) + '}');
                }
                else {
                    response.send('{"login":false}');
                }
            });
        })
        //Handle GET requests sent to the cat path
        app.get('/M00892631/searchUsers/:users', async (request, response) => {
            const collectionName = 'users';
            const user = request.params['users'];
            try {
                let query = { username: user }
                const userData = await db.find(collectionName, query);
                //Send response
                response.send(JSON.stringify(userData));
            } catch (error) {
                response.send('Failed to insert data');
            }
        });
        app.get('/M00892631/getUsers', async (request, response) => {
            const collectionName = 'users';
            try {
                const userData = await db.findExcept(collectionName, request.session.username);
                //Send response
                response.send(JSON.stringify(userData));
            } catch (error) {
                response.send('Failed to insert data');
            }
        });
        app.listen(8080, () => {
            console.log("Listening on 8080.")
        });
        //Handle POST requests sent to /upload path
        app.post('/M00892631/upload', async (request, response) => {
            const collectionName = 'posts';
            //Check to see if a file has been submitted on this path
            if (!request.files || Object.keys(request.files).length === 0) {
                return response.status(400).send('{"upload": false, "error": "Files missing"}');
            }

            // The name of the input field (i.e. "myFile") is used to retrieve the uploaded file
            let myFile = request.files.myFile;
            let postData = JSON.parse(request.body.postData);

            //CHECK THAT IT IS AN IMAGE FILE, NOT AN .EXE ETC.

            /* Use the mv() method to place the file in the folder called 'uploads' on the server.
                This is in the current directory */
            myFile.mv('./public/uploads/' + myFile.name, async (err) => {
                postData.filePath = './uploads/' + myFile.name; // File path
                postData.username = `${request.session.username}`; // Session email
                const currentTime = new Date();
                postData.time = currentTime.toLocaleTimeString(); // Time
                postData.date = currentTime.toLocaleDateString(); // Date
                try {
                    await db.insertData(collectionName, postData);
                    //Send back confirmation of the upload to the client.
                    response.send('{"filename": "' + myFile.name +
                        '", "upload": true}');
                } catch (error) {
                    response.status(500).send('{"filename": "' +
                        myFile.name + '", "upload": false, "error": "' +
                        JSON.stringify(err) + '"}');
                }
            });

        });
        app.get('/M00892631/posts', async (request, response) => {
            const collectionName = 'posts';
            try {
                const dataToPost = await db.findExcept(collectionName, request.session.username);
                //Send response
                response.send(JSON.stringify(dataToPost));
            } catch (error) {
                response.send('Failed to insert data');
            }

        })
        app.get('/M00892631/follow_posts', async (request, response) => {
            const collectionName = 'followings';
            const client_query = { followingUser: request.session.username };
            let followedUsers = [];
            try {
                let followings = await db.find(collectionName, { followingUser: request.session.username });
                for (const following of followings) {
                    followedUsers.push(following.followedUser);
                };
                const dataToFollow = await db.findMany('posts', followedUsers);
                //Send response
                response.send(JSON.stringify(dataToFollow));
            } catch (error) {
                response.send('Failed to insert data');
            }

        })
        app.get('/M00892631/getFollowings', async (request, response) => {
            const collectionName = 'followings';
            const client_query = { followingUser: request.session.username };
            try {
                let followings = await db.find(collectionName, client_query);
                //Send response
                response.send(JSON.stringify(followings));
            } catch (error) {
                response.send('Failed to insert data');
            }

        })
        app.get('/M00892631/getlikes/:postId', async (request, response) => {
            const collectionName = 'likes';
            const post_id = request.params['postId'];
            const post_query = { postId: `${post_id}` };
            const client_query = { postId: post_id, likingUser: request.session.username };
            try {
                let isLiked = '';
                let likes = await db.find(collectionName, post_query);
                let likeStatus = await db.find(collectionName, client_query);
                if (likeStatus.length > 0) {
                    isLiked = "true";
                } else {
                    isLiked = "false"
                }
                const numberOfLikes = likes.length;
                //Send response
                response.send(JSON.stringify({ likeNumber: numberOfLikes, likeStatus: isLiked }));
            } catch (error) {
                response.send('Failed to insert data');
            }
        })
        app.get('/M00892631/searchPosts/:search_term', async (request, response) => {
            const collectionName = 'posts';
            const searchTerm = request.params['search_term'];
            try {
                let searchedPosts = await db.findManyFields(collectionName, searchTerm);
                //Send response
                response.send(JSON.stringify(searchedPosts));
            } catch (error) {
                response.send('Failed to insert data');
            }
        })

    })

    .catch((error) => {
        console.error('Failed to start server:', error);
    });

process.on('SIGINT', () => {
    db.close();
    process.exit();
});



