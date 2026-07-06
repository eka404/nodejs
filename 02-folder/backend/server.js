import express from "express";

const app = express();

app.get('/', (req, res) => {
    res.send("Server is ready");
})

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: "Programming Joke",
            content: "Why do programmers prefer dark mode? Because light attracts bugs."
        },
        {
            id: 2,
            title: "JavaScript Joke",
            content: "Why did the JavaScript developer wear glasses? Because he couldn't C#."
        },
        {
            id: 3,
            title: "Database Joke",
            content: "I told my database a joke, but it didn't get the relation."
        },
        {
            id: 4,
            title: "Computer Joke",
            content: "Why was the computer cold? It left its Windows open."
        },
        {
            id: 5,
            title: "Debugging Joke",
            content: "Debugging: Being the detective in a crime movie where you are also the murderer."
        },
        {
            id: 6,
            title: "Student Joke",
            content: "I studied for two hours and rewarded myself with five hours of scrolling."
        },
        {
            id: 7,
            title: "Math Joke",
            content: "Why was the equal sign so humble? Because it knew it wasn't less than or greater than anyone else."
        },
        {
            id: 8,
            title: "Coffee Joke",
            content: "How does a coffee bean say goodbye? 'Catch you latte!'"
        },
        {
            id: 9,
            title: "AI Joke",
            content: "I asked an AI for a joke. It said, 'Humanity's password practices.'"
        },
        {
            id: 10,
            title: "Network Joke",
            content: "Why did the network administrator break up with the router? Too many connection issues."
        }
    ];
    res.send(jokes);
})

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})