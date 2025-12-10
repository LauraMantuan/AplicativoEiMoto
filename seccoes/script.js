const debitoBtn = document.getElementById("btn-debito");
const creditoBtn = document.getElementById("btn-credito");
const pixBtn = document.getElementById("btn-pix");
const ocultoDeb = document.querySelector(".oculto-deb");
const ocultoCre = document.querySelector(".oculto-cre");
const ocultoPix = document.querySelector(".oculto-pix");
const fundoAplicativo = document.getElementById('aplicativo');

debitoBtn.addEventListener("click", () => {
    
    if (ocultoDeb.style.display === "block") {
        ocultoDeb.style.display = "none";
       
    } else {
        ocultoDeb.style.display = "block";
        fundoAplicativo.style.height = "auto";
    }
});

creditoBtn.addEventListener("click", () => {
    if (ocultoCre.style.display === "block") {
        ocultoCre.style.display = "none";
    } else {
        ocultoCre.style.display = "block";

    }
});

pixBtn.addEventListener("click", () => {
      if (ocultoPix.style.display === "block") {
        ocultoPix.style.display = "none";
    } else {
        ocultoPix.style.display = "block";

    }

});