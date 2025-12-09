<template>
    <h1 class="text-center">Ösztöndíj kalkulátor</h1>
    <div class="container">
        <p>
            Évismétlő / esti / 2. szakma: <input type="radio" name="jar" v-model="nemJar" :value="true">
        </p>
        <p >
            Nappali: <input type="radio" name="jar" v-model="nemJar" :value="false">
        </p>

        <form v-if="!nemJar" class="container" @submit.prevent="store.calc(evfolyam, atlag, beszamithato)">           
            <p>
                <input type="radio" name="cif" v-model="store.tipus" value="szakképző">
                Szakképző
            </p>
            <p>
                <input type="radio" name="cif" v-model="store.tipus" value="technikum">
                Technikum
            </p>
            <p>
                Aktuális évfolyam:
                <select v-model="evfolyam">
                    <option v-for="(evf, index) in evfolyamok" :key="index">{{ evf }}</option>
                </select>
            </p>
            <p v-if="evfolyam != '9'">
                Előző év végi tanulmányi átlag: <input type="text" v-model="atlag" placeholder="Átlag megadása">
            </p>
            <p>
                <input type="checkbox" v-model="beszamithato">
                Előző tanévből nem rendelkezik szakképzés keretében teljesített tanulmányi átlaggal.
            </p>
            <button class="btn btn-primary">Számol</button>
        </form>
        <p v-if="nemJar" class="text-danger">Nem jár ösztöndíj!</p>
        <p v-else>Ösztöndíj összege: {{ store.osztondij }} Ft</p>
    </div>
</template>

<script setup>    
    import { useOsztondijStore } from '@/stores/osztondij';

    import { ref } from 'vue';
    const evfolyamok = ref(['9','10','11','12','13','1/13. I. félév','1/13. II. félév', '2/14'])
    const store = useOsztondijStore()
    const nemJar = ref()
    const atlag = ref(0)
    const beszamithato = ref(false)
    const evfolyam = ref('')

    
</script>
