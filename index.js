 import Telegrambot from "node-telegram-bot-api  ";
   const TOKEN = "8451194077:AAFtNUASs0UmPrDYpThLmIaq9ziU9N0M68A"
    const bot = new Telegrambot(TOKEN, { polling: true});
    bot.on("message",function (msg){
        const chatId = msg.chat.id;
        const text = msg.text;
        console.log (msg)
        bot.sendMessage(chatId, `--> ${text}`)
    });
    console.log("bot ishga tushdi ..")