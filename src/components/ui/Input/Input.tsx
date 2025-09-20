import { cc } from 'utils/combineClasses'
import styles from './styles.module.scss'

interface Props {
  className?: string
}

interface inputProps extends Props {
  placeholder: string
  onChange: (value: string) => void
}

const Input = ({placeholder, onChange}: inputProps) => {
  
  return  <input className={styles.inputRoot} placeholder={placeholder} onChange={(e)=>onChange(e.target.value)} ></input>
}


export default Input
