var vetura = {
    marka: "BMW",
    model: "F10",
    viti: 2022,
    ngjyre: "E zeze",
    shpejtesi: 0, // number (not string!)
    karburanti: 50,
    ndezur: false,

    start: function() {
        if (this.ndezur) {
            console.log("Vetura eshte e ndezur");
        } else if (this.karburanti <= 0) {
            console.log("Vetura nuk eshte e ndezur sepse nuk ka karburant");
        } else {
            this.ndezur = true;
            console.log("Vetura eshte ndezur, gati per levizje");
        }
    },

    leviz: function() {
        if (!this.ndezur) {
            console.log("Vetura nuk eshte e ndezur, nuk mund te leviz");
            return;
        }
        if (this.karburanti <= 0) {
            console.log("Karburanti ka mbaruar! Vetura nuk mund te leviz.");
            return;
        }

        var sasia = 10;
        this.shpejtesi += sasia;
        this.karburanti -= sasia * 0.2;

        console.log("Shpejtesia: " + this.shpejtesi + " km/h");
        console.log("Karburanti: " + this.karburanti.toFixed(1) + " l");
    },
     freno: function() {
        if(this.shpejtesi <= 0) {
            console.log("vetura eshte e ndalur nuk mund ta perdoresh frenin")
        } else {
            this.shpejtesia-= 10;
            console.log("Shpejtesia:" + this.shpejtesi + " km/h");
        }
    }
};

vetura.start();
vetura.leviz();
vetura.leviz();
vetura.freno();
vetura.freno();
vetura.freno();
vetura.freno();
vetura.freno();