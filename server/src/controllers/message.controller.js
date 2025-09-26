import ChatUser from "../models/chatUser.model.js";
import Message from "../models/message.model.js";

export const getUsersForSidebar = async(req, res) => {
    console.log("getUsersForSidebar Route");

    try{
        const loggedInUserId = req.user._id;
        // $ne means "not equal to", "-password" indicates that the users passwords should not be returned.
        const filteredUsers = await ChatUser.find({_id: {$ne:loggedInUserId}}).select("-password");

        if (filteredUsers.length == 0) {
            console.log("You are the only user...");
        } 

        res.status(200).json(filteredUsers);
    } catch (error) {
        console.error("Error in getUsersForSidebar: ", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export const getMessages = async (req, res) => {
    try {
        const { id:userToChatId } = req.params;
        const myId = req.user._id;

        const messages = await Message.find({ 
            $or:[
                {
                    senderId:myId, receiverId:userToChatId
                },
                {
                    senderId:userToChatId, recieverId:myId
                }
            ]
        })

        res.status(200).json(messages);
    } catch(error) {
        console.log("Error in getMessage controller: ", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
}

export const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body;
        const { id: receiverId } = req.params;
        const senderId = req.user._id;

        let imageUrl;

        if (image) {
            //upload base64 image to cloudinary
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image: imageUrl,
        });

        await new Message.save();

        // realtime functionality goes here => socket.io

        res.status(201).json(newMessage);

    } catch (error) {
        console.log("Error in sendMessage controller:", error.message );
        res.status(500).json({ message: "Internal server error" });
    }
}