var Participante, Instituicao, Interesse, Turno, Presenca;

function criterios(){
    document.getElementById("participante").addEventListener("input",function(){
        this.value = this.value.replace(/[^a-zA-ZÀ-ÿ\s]/g,"");
    })
    document.getElementById("instituicao").addEventListener("input", function() {
        this.value = this.value.replace(/[^a-zA-ZÀ-ÿ0-9\s.\-'\(\)/]/g, "");
    })
    document.getElementById("comentarios").style.resize = "none";
}

function validar(){
    Participante = document.getElementById("participante").value;
        if(Participante == ""){
        alert("Campo Nome do Participante é obrigatório!");
        document.getElementById("participante").style.borderColor = "red";
        return false;}

    Instituicao = document.getElementById("instituicao").value;
        if(Instituicao == ""){
        alert("Campo Instituição é obrigatório!");
        document.getElementById("instituicao").style.borderColor = "red";
        return false;}

    Interesse = document.getElementById("area").value;
        if (Interesse == "") {
        alert("Selecione uma opção de Interesse!");
        document.getElementById("area").style.borderColor = "red";
        return false;}

    Turno = document.getElementById("turno").value;
        if (Turno == "") {
        alert("Selecione uma opção de Turno!");
        document.getElementById("turno").style.borderColor = "red";
        return false;}
    
    Presenca = document.querySelector('input[name="presenca"]:checked');
        if(!Presenca){
        alert("Campo Presenca é obrigatório!");
        return false;}

        alert("Inscrição enviada com sucesso!");
        return true;
}