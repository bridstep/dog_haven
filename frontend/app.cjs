/*
SETUP
*/
const express = require('express');
const path = require('path');
const app = express();
const PORT = 7349;

app.use(express.static(path.join(__dirname, 'dist')));

/*
    ROUTES
*/
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

/*
    LISTENER
*/
app.listen(PORT, function(){
    console.log('Express started on http://classwork.engr.oregonstate.edu:' + PORT + '; press Ctrl-C to terminate.')
});