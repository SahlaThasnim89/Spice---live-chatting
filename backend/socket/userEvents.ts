import type { Server as socketIOServer,Socket } from "socket.io";

export function registerUserEvents(io:socketIOServer,socket:Socket){
    socket.on("testSocket",(data)=>{
        socket.emit('testSocket',{msg:"realtime updates!!!"})
    })
}