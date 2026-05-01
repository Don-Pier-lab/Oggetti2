let rubrica = {
    listaContatti: [
        {name: `Anna`, number: 1234567890},
        {name: `Davide`, number: 45454545},
        {name: `Walter`, number: 4545554678}
    ],

    showAllContacts: function(){
        this.listaContatti.forEach(contatto => {
            console.log(`${contatto.name}: ${contatto.number}`);
        })
    },

    showContact: function(nome){
        let contatto = this.listaContatti.find(contatto => contatto.name == nome)

        if(contatto){
            console.log(`CONTATTO TROVATO - ${contatto.name}: ${contatto.number}`);
        }else{
            console.log(`CONTATTO NON TROVATO`);
        }
    },

    removeAddContacts: function(nome, numero){
        let contatto = this.listaContatti.find(contatto => contatto.name == nome)
        let index = this.listaContatti.indexOf(contatto)

        if(contatto){
            this.listaContatti.splice(index, 1)
            console.log(`CONTATTO ELIMINATO`);
        }else{
            this.listaContatti.push({name: nome, number: numero})
            console.log(`CONTATTO AGGIUNTO`);
        }
    },

    modifyContact: function(nome, nuovoNumero){
        let contatto = this.listaContatti.find(contatto => contatto.name == nome)

        if(contatto){
            contatto.number = nuovoNumero;
            console.log(`CONTATTO MODIFICATO`);
        }else{
            console.log(`CONTATTO NON TROVATO`);
        }
    }
}

rubrica.showAllContacts();
rubrica.removeAddContacts(`Pierpaolo`, 333111222);
rubrica.modifyContact(`Anna`, 999888777);
rubrica.showContact(`Davide`);
rubrica.showAllContacts();