import { JSX } from 'react'
import { Navigate } from 'react-router-dom'
import HomePage from '../home/HomePage.tsx'
import Portfolio from '../portfolio/Portfolio.tsx'
import Contacts from '../contacts/Contacts.tsx'

export interface IRoute {
    path: string
    element: () => JSX.Element
    displayName: string
}

export const routeConfig: IRoute[] = [
    { path: '/', element: HomePage, displayName: 'Главная страница' },
    { path: '/portfolio', element: Portfolio, displayName: 'Портфолио' },
    { path: '/contacts', element: Contacts, displayName: 'Контакты' },
    {
        path: '/portfolio/marriages',
        element: () => <Navigate to="/portfolio" replace />,
        displayName: 'Свадебные видео',
    },
]
