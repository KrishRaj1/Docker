const GREETINGS = [
    "Hello",
    "Remeber to add",
    "Complete the task"
];

module.exports = async (req, res) => {
    res.send({
        greeting: GREETINGS[ Math.floor( Math.random() * GREETINGS.length )],
    });
};
