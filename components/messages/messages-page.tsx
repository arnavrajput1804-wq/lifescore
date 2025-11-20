'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Send, Search } from 'lucide-react'
import Link from 'next/link'

type Message = {
  id: string
  text: string
  sender: 'user' | 'other'
  timestamp: Date
}

type Conversation = {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: Date
  unread: boolean
  messages: Message[]
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    avatar: 'SC',
    lastMessage: 'That sounds great! When can we start?',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    unread: true,
    messages: [
      { id: '1', text: 'Hi John, interested in collaborating?', sender: 'other', timestamp: new Date() },
      { id: '2', text: 'Hi Sarah! Tell me more about it', sender: 'user', timestamp: new Date() },
      { id: '3', text: 'That sounds great! When can we start?', sender: 'other', timestamp: new Date() },
    ],
  },
  {
    id: '2',
    name: 'TechCorp Recruiter',
    avatar: 'TC',
    lastMessage: 'We would love to discuss this opportunity with you',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unread: true,
    messages: [
      { id: '1', text: 'Hi John, we saw your profile and loved it', sender: 'other', timestamp: new Date() },
      { id: '2', text: 'Thank you! I appreciate that', sender: 'user', timestamp: new Date() },
      { id: '3', text: 'We would love to discuss this opportunity with you', sender: 'other', timestamp: new Date() },
    ],
  },
  {
    id: '3',
    name: 'Mike Johnson',
    avatar: 'MJ',
    lastMessage: 'Looking forward to working with you!',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    unread: false,
    messages: [
      { id: '1', text: 'Hey John, want to team up on that project?', sender: 'other', timestamp: new Date() },
      { id: '2', text: 'That would be awesome', sender: 'user', timestamp: new Date() },
      { id: '3', text: 'Looking forward to working with you!', sender: 'other', timestamp: new Date() },
    ],
  },
]

export function MessagesPage() {
  const [conversations, setConversations] = useState(mockConversations)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [messageText, setMessageText] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const selectedConversation = conversations.find((c) => c.id === selectedId)

  const filteredConversations = conversations.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedConversation) return

    const updatedConversations = conversations.map((c) => {
      if (c.id === selectedConversation.id) {
        return {
          ...c,
          messages: [
            ...c.messages,
            {
              id: String(c.messages.length + 1),
              text: messageText,
              sender: 'user' as const,
              timestamp: new Date(),
            },
          ],
          lastMessage: messageText,
          timestamp: new Date(),
        }
      }
      return c
    })

    setConversations(updatedConversations)
    setMessageText('')
  }

  return (
    <DashboardLayout>
      <div className="grid gap-6 h-screen md:grid-cols-3 md:h-[calc(100vh-120px)]">
        {/* Conversations List */}
        <div className="md:col-span-1 flex flex-col">
          <div className="space-y-4 pb-4">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <h1 className="text-2xl font-bold">Messages</h1>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2 overflow-y-auto flex-1">
            {filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setSelectedId(conversation.id)}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  selectedId === conversation.id
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-muted'
                } ${conversation.unread ? 'font-semibold' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 text-xs font-semibold">
                    {selectedId === conversation.id
                      ? conversation.avatar
                      : conversation.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold line-clamp-1">
                      {conversation.name}
                    </p>
                    <p
                      className={`text-xs line-clamp-1 ${
                        selectedId === conversation.id
                          ? 'opacity-90'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unread && (
                    <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat View */}
        {selectedConversation ? (
          <div className="md:col-span-2 flex flex-col border-l border-border">
            {/* Header */}
            <div className="border-b border-border p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-semibold text-primary-foreground">
                  {selectedConversation.avatar}
                </div>
                <div>
                  <p className="font-semibold">{selectedConversation.name}</p>
                  <p className="text-xs text-muted-foreground">Active now</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedConversation.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-border p-4 flex gap-2">
              <Input
                placeholder="Type a message..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleSendMessage()
                }}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!messageText.trim()}
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="md:col-span-2 flex items-center justify-center">
            <p className="text-muted-foreground">Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
