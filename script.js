//Função conecta produto ao WhatsApp
function enviarPedido(nomeProduto, precoProduto){
    const meuNumero = "556993075430"; //Meu número real

    //Mensagem personalizada Cliente -->Dona
    const mensagem = "Olá, vim pelo Instagram! Gostaria de mais informações sobre esta peça:\n\n" +
                     "Produto: " + nomeProduto + "\n" +
                     "Valor: " + precoProduto + "\n\n" +
                     "Gostaria de realizar um orçamento.";

const mensagemCodificada = encodeURIComponent(mensagem);

//link com API do WhatsApp
const linkWhatsApp = "https://wa.me/" + meuNumero + "?text=" + mensagemCodificada;

//Redrecionar o Cliente para conversa
window.open(linkWhatsApp, "_blank");
}

function filtrarProdutos(categoria){

    const produtos =
    document.querySelectorAll('.produto-card');

    produtos.forEach(produto =>{

        if(categoria === 'todos'){
         
            produto.style.display = 'block';

        }else if(produto.classList.contains(categoria)){

            produto.style.display = 'block';

        }else{ 
            
            produto.style.display = 'none';

        }
    });
}

