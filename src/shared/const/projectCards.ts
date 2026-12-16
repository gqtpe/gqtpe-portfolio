import generateUID from "@/shared/helpers/uuid.ts";


type Card = {
    img: string
    title: string
    subtitle: string
    id: string
    icon: string
    year: number
    category: string
    path: string
}
const projectCards: Card[] = [
    {
        img: '/01hero.jpg',
        title: 'Spotify',
        subtitle: 'Project based on Spotify Web API',
        icon: "bi-spotify",
        path: '/project/spotify',
        year: 2024,
        category: "Web Design",
        id: generateUID('project-card')
    },
    {
        img: '/02hero.jpg',
        title: 'Trello',
        subtitle: 'Task management app with user authorization',
        icon: "co-trello",
        path:'/project/trello',
        year: 2024,
        category: "Web Design",
        id: generateUID('project-card')
    },
    {
        img: '/04hero.jpg',
        title: 'Portfolio',
        subtitle: 'Personal portfolio built with Vue, Sanity CMS and custom animations',
        icon: "bi-file-earmark-person",
        path: '/project/portfolio',
        year: 2025,
        category: "Web Design",
        id: generateUID('project-card'),
    }
]
export default projectCards