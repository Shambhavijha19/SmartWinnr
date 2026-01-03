const Message = require('../models/Message');
const Chat = require('../models/Chat');
const User = require('../models/User');

// @desc    Send a message
// @route   POST /api/message
// @access  Private
exports.sendMessage = async (req, res) => {
  try {
    const { content, chatId, mediaUrl } = req.body;

    if (!content && !mediaUrl) {
      return res.status(400).json({ message: 'Please provide message content' });
    }

    if (!chatId) {
      return res.status(400).json({ message: 'Please provide chatId' });
    }

    let message = await Message.create({
      sender: req.user.id,
      content,
      chat: chatId,
      mediaUrl,
    });

    message = await message.populate('sender', 'name pic email');
    message = await message.populate('chat');
    message = await User.populate(message, {
      path: 'chat.users',
      select: 'name pic email',
    });

    await Chat.findByIdAndUpdate(chatId, {
      latestMessage: message,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch all messages of a chat
// @route   GET /api/message/:chatId
// @access  Private
exports.allMessages = async (req, res) => {
  try {
    const messages = await Message.find({ chat: req.params.chatId })
      .populate('sender', 'name pic email')
      .populate('chat');

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
