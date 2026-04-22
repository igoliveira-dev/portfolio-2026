import type { ReactNode } from "react"
import { Button } from "./styles"

export type Props = {
    black?: boolean
    children: ReactNode
    destination: string
}

export const LinkButton = ({ children, destination }: Props) => {

    return <Button href={destination} $black={children === 'Ver projetos' ? true : false}>{children}</Button>
}