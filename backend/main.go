package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"

	"golang.org/x/net/websocket"
)

type Server struct {
	conn map[*websocket.Conn]bool
}

type Frame struct {
	Type string      `json:"type"`
	Data interface{} `json:"data"`
}

func (s *Server) HandleWS(ws *websocket.Conn) {
	s.conn[ws] = true

	for k, v := range s.conn {
		fmt.Printf("connection: %p\nactive: %t\n", k, v)
	}

	s.ReadLoop(ws)
}

func (s *Server) ReadLoop(c *websocket.Conn) {
	var frame Frame
	buffer := make([]byte, 1024)

	for {
		n, err := c.Read(buffer)

		if err != nil {
			fmt.Println("Can't read message from client.")
		}

		if err == io.EOF {
			delete(s.conn, c)
			break
		}

		if err := json.Unmarshal(buffer[:n], &frame); err != nil {
			fmt.Println("Invalid message format.")
			continue
		}

		s.SendDataForAll(frame, c)
	}
}

func (s *Server) SendDataForAll(frame Frame, sendler *websocket.Conn) {
	data, _ := json.Marshal(frame)

	for conn, active := range s.conn {
		if active && conn != sendler {
			conn.Write(data)
		}
	}
}

func main() {
	s := &Server{}
	s.conn = make(map[*websocket.Conn]bool)

	http.Handle("/ws", websocket.Handler(s.HandleWS))

	if err := http.ListenAndServe(":8080", nil); err != nil {
		log.Fatal(err)
	}
}
