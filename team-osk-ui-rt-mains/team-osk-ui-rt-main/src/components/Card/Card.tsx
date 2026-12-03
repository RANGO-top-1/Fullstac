import './Card.module.scss';
import { Children } from 'react';

interface props {
    title: string,
    children: React.ReactNode
}

const Card = (props: props) => {
    return (
        <div className='card'>
            <p className='card-head'>{props.title}</p>
            {Children.map(props.children, child =>
                <div>
                    {child}
                </div>)}
        </div>
    )
}

export default Card;