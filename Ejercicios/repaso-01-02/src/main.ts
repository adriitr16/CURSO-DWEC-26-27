import { ejercicio01 } from './ejercicio-01'
import { ejercicio02 } from './ejercicio-02'

const ejercicios: Array<() => void> = [
  ejercicio01,
  ejercicio02]

for (let i = 0; i < ejercicios.length; i++) {
  console.log(`\n===== Ejercicio ${i + 1} =====`)
  ejercicios[i]()
}  
