import { useState } from "react";
import { joinRoom } from "@trystero-p2p/torrent";
import { type MessageAction, type Room } from "trystero";
import "./index.css";

function App() {
  const [roomID, setRoomID] = useState("");
  const [room, setRoom] = useState<Room | null>(null);
  const [chatAction, setChatAction] = useState<MessageAction<string> | null>(
    null,
  );

  const [currentChat, setCurrentChat] = useState("");
  const [chats, setChats] = useState<string[]>([]);

  const onJoin = () => {
    if (roomID == "") return;
    const room = joinRoom({ appId: "p2pepicchatkwintorxd" }, roomID);
    setRoom(room);

    const chat = room.makeAction<string>("chat");
    setChatAction(chat);
    chat.onMessage = (data) => setChats((prev) => [...prev, data]);
  };

  const onChat = () => {
    if (chatAction == null) return;
    if (currentChat == "") return;
    chatAction.send(currentChat);
    setChats((prev) => [...prev, currentChat]);
    setCurrentChat("");
  };

  return !room ? (
    <section className="m-10">
      <p>Join een room plox</p>
      <label className="flex flex-col">
        RoomID:
        <input
          className="border w-50"
          value={roomID}
          onChange={(e) => setRoomID(e.target.value)}
        ></input>
      </label>
      <button
        className="border mt-2 p-2 cursor-pointer hover:bg-neutral-300"
        onClick={onJoin}
      >
        Join
      </button>
    </section>
  ) : (
    <section className="m-10">
      <label className="flex flex-col">
        Chats:
        {chats.map((chat, index) => (
          <p key={index}>{chat}</p>
        ))}
      </label>
      <label className="flex flex-col">
        Stuur een chat:
        <input
          className="border w-50"
          value={currentChat}
          onChange={(e) => setCurrentChat(e.target.value)}
        ></input>
      </label>
      <button
        className="border mt-2 p-2 cursor-pointer hover:bg-neutral-300"
        onClick={onChat}
      >
        Versturen
      </button>
    </section>
  );
}

export default App;
