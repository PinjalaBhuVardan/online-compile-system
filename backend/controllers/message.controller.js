const Message = require("../models/message.model");


// SEND MESSAGE
const sendMessage = async (req, res) => {

    try {

        const newMessage = new Message(req.body);

        await newMessage.save();

        res.status(201).json({
            message: "Message Sent Successfully",
            newMessage
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// GET ALL MESSAGES
const getMessages = async (req, res) => {

    try {

        const messages = await Message.find()
        .populate("senderId", "name")
        .populate("receiverId", "name");

        res.status(200).json(messages);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


module.exports = {
    sendMessage,
    getMessages
};