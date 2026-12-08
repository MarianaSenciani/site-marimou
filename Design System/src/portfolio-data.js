import sicredi from './assets/sicredi.jpg'
import lwsa from './assets/lwsa-cover.jpg'
import livo from './assets/livo-cover.jpg'
import web from './assets/web.jpg'
import mobile from './assets/mobile.jpg'
import team from './assets/team.jpg'
import reception from './assets/reception.jpg'
import institutional from './assets/institutional.jpg'
import home from './assets/livo-home.jpg'
import product from './assets/livo-product.jpg'
import checkout from './assets/livo-checkout.jpg'

export const portfolio = 'https://site-marimou.vercel.app'
export const projects = [
  { id:'sicredi', client:'Sicredi', cover:sicredi, media:[web,mobile], category:'Pesquisa & experiência web', title:'Informação financeira que começa pela escuta.', metric:'+260 mil', caption:'sessões nas três URLs · jun–dez/2025' },
  { id:'lwsa', client:'LWSA', cover:lwsa, media:[team,institutional,reception], category:'Pesquisa & estratégia de marca', title:'Uma marca para acompanhar a expansão.', metric:'LWSA', caption:'uma nova identidade para o grupo' },
  { id:'livo', client:'LIVO', cover:livo, media:[home,product,checkout], category:'UX & e-commerce', title:'Menos fricção entre escolher e comprar.', metric:'42% → 20%', caption:'abandono de carrinho · após 2 meses' },
]
export const phases = [
  ['Entender','Investigar e decidir','Começo ouvindo as pessoas e entendendo o contexto.', 'Escutar e observar','Conversas, dados, uso real e o conhecimento de quem vive o produto.','Escolher um foco','O que vale resolver agora e como vamos reconhecer avanço.',['Research','Discovery','Priorização']],
  ['Construir','Dar forma à solução','Organizo caminhos, desenho alternativas e coloco as ideias à prova.','Experimentar cedo','Comparar caminhos enquanto mudar ainda custa pouco.','Entregar junto','Detalhar regras e estados com Engenharia.',['Fluxos','UI','Componentes']],
  ['Evoluir','Aprender com o uso','Acompanho a entrega e os sinais de uso.','Ouvir os sinais','Reunir feedbacks e métricas do produto.','Decidir o próximo passo','Priorizar ajustes com o time a partir do uso.',['Handoff','Feedback','Métricas']],
]
