import React from 'react'
import { Link } from 'react-router-dom'
import style from './Button.module.css'
const Button = (props) => {
  const className = `${style.main_btn} ${props.className || ""}`;

  if (props.to) {
    return (
      <Link to={props.to} className={className} onClick={props.onClick}>
        {props.name}
      </Link>
    );
  }

  return (
    <button
      className={className}
      type={props.type || "button"}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.name}
    </button>
  )
}

export default Button;
