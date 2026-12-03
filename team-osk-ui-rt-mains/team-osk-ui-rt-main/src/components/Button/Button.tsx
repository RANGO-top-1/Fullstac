import React from "react";



export interface ButtonProps {
    label: string,
    bgColor?: string,
    onClick?: () => void,
    disabled?: boolean
}

const Button = (props: ButtonProps) => {
    return <button
            style={{
                background: props.disabled ? 'grey' : props.bgColor
            }}
            disabled={props.disabled}
        onClick={props.onClick}
    >
        {props.label}
    </button>
};

export default Button;