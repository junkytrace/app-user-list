import { User } from "../types"

const MOCK_USERS: User[] = [
  { id: 1, name: "Тони Старк", email: "ironman@example.com" },
  { id: 2, name: "Стив Роджерс", email: "captain.america@example.com" },
  { id: 3, name: "Тор Оддинсон", email: "thor@example.com" },
  { id: 4, name: "Наташа Романофф", email: "black.widow@example.com" },
  { id: 5, name: "Брюс Баннер", email: "hulk@example.com" },
  { id: 6, name: "Клинт Бартон", email: "hawkeye@example.com" },
  { id: 7, name: "Питер Паркер", email: "spider.man@example.com" },
  { id: 8, name: "Ванда Максимофф", email: "scarlet.witch@example.com" },
  { id: 9, name: "Доктор Стрэндж", email: "doctor.strange@example.com" },
  { id: 10, name: "Т'Чалла", email: "black.panther@example.com" },
]

export const getUsers = async (searchQuery?: string): Promise<User[]> => {
  await new Promise((resolve) => setTimeout(resolve, 1500))

  let users = [...MOCK_USERS]

  if (searchQuery && searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim()
    users = users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    )
  }

  return users
}
