import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useOsztondijStore = defineStore('osztondij', () => {
  const osztondij = ref(0)
  const alap = ref(100000)
  const tipus = ref('')
  
  function calc(evf, atlag, beszamithato) {
    let szazalek = 0
    if (!tipus.value) {
      osztondij.value = 0
      return
    }

    const evfolyam = evf //nekem fura ez az evf de nem akartam nagyon megmásítani
    const avg = parseFloat(String(atlag).replace(',', '.'))


    
    
    if (beszamithato === true) {
      szazalek = 0.16
    }

    else if (evfolyam === '9') {
      if (tipus.value === 'szakképző') {
        szazalek = 0.16 
      } else if (tipus.value === 'technikum') {
        szazalek = 0.08    
      }
    }
 
    else {
      if (isNaN(avg) || avg < 2) { //isNaN csak numbert fogad be
        
        szazalek = 0
      } else if (avg < 3) {
        szazalek = 0.08
      } else if (avg < 4) {
        szazalek = 0.25
      } else if (avg < 4.5) {
        szazalek = 0.42
      } else {
        szazalek = 0.59
      }
  }
  osztondij.value = Math.round(alap.value * szazalek)
}

  return { osztondij, alap, tipus,  calc}
})
