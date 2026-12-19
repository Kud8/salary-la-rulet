export type Location = {
  id: string
  title: string
  sheetUrl: string
  gid: string
  range: string;
  multipleBarista?: boolean
}

export type Barista = {
  id: string
  name: string
  bonus: number
}

export const locations: Location[] = [
  {
    id: 'bvp',
    title: 'БВП 47А',
    sheetUrl: 'https://docs.google.com/spreadsheets/d/1wdsUzr3XTMNgz1BBuWewYIQaaxAiFSL-kTv_-QdQ4lw/',
    gid: '697972708',
    multipleBarista: true,
    range: 'AA:BA'
  },
  {
    id: 'magnit',
    title: 'Магнит',
    sheetUrl: 'https://docs.google.com/spreadsheets/d/1rN9E0S2iJV4KVY5-6EXAy22QyNR4bE74nf2W0894q2M',
    gid: '406457391',
    range: 'Z:BA'
  },
  {
    id: 'trc',
    title: 'ТРЦ',
    multipleBarista: true,
    sheetUrl: 'https://docs.google.com/spreadsheets/d/1cMYKmzut5GBoWr2FUqbhQsDJBFbE3VtrAErIszYZ3SQ',
    gid: '968214083',
    range: 'AB:BC'
  },
  {
    id: '30let',
    title: '30 Лет Победы',
    multipleBarista: true,
    sheetUrl: 'https://docs.google.com/spreadsheets/d/1iiQkQF7RbF2Ff7VGJiHGoi8niYVIKAH7EnjVosTVUf0',
    gid: '567909643',
    range: 'AO:BU'
  },
]

export const baristas: Barista[] = [
  { id: 'maria', name: 'Мария О', bonus: 0 },
  { id: 'Anya', name: 'Аня', bonus: 0 },
  { id: 'Alina', name: 'Алина', bonus: 0 },
  { id: 'Nikita', name: 'Никита', bonus: 0 },
  { id: 'Anya2', name: 'Анна2', bonus: 0 },
  { id: 'Angelina', name: 'Ангелина', bonus: 0 },
  { id: 'Ulyana', name: 'Ульяна', bonus: 0 },
  { id: 'Nastya', name: 'Настя', bonus: 0 },
  { id: 'Kirill', name: 'Кирилл', bonus: 0 },
  { id: 'Sasha', name: 'Саша', bonus: 0 },
  { id: 'Artem', name: 'Артём', bonus: 0 },
  { id: 'Igor', name: 'Игорь', bonus: 0 },
  { id: 'Maxim', name: 'Максим', bonus: 0 },
  { id: 'Yana', name: 'Яна', bonus: 0 },
]