Prompt Utilizado:

Você é um desenvolvedor Front-End sênior especializado em HTML, CSS e JavaScript puro.
Sua tarefa é criar uma aplicação web completa uszando apenas HTML, CSS e Java Script sem frameworks ou bibliotecas externas. O projeto deve ser um sistema CRUD com tema de Games, seguindo rigorosamente todos os requisitos abaixo.

ESTRUTURA OBRIGATÓRIA DO PROJETO
O projeto deve ser entregue exatamente nesta estrutura:
├── index.html
├── style.css
├── script.js
Não crie arquivos adicionais.

TEMA DO PROJETO
Crie um sistema de catálogo e gerenciamento de jogos.
A aplicação deve possuir visual moderno inspirado em plataformas como Steam, Epic Games e Xbox Game Pass.
O usuário poderá cadastrar, editar, visualizar e remover jogos favoritos.

REQUISITOS FUNCIONAIS
1. Tela de Login
Ao abrir o sistema:
•	Exibir apenas o formulário de login.
•	Ocultar completamente a área principal.
Campos:
•	Usuário
•	Senha
Usuário: Aluno
Senha: fiap2025
•	Mostra mensagem de erro na tela se o login estiver incorreto
•	Não permiti nenhum campo vazio no login
Se usuário estiver vazio: Exibir mensagem visual de erro.
Se senha estiver vazia: Exibir mensagem visual de erro.
Se login estiver incorreto: Exibir mensagem visual de erro.
Não utilizar alert().
Não utilizar console.log() como feedback principal.
A mensagem deve aparecer diretamente na interface.

2. Após Login
Após autenticação bem-sucedida:
•	Ocultar login.
•	Exibir sistema CRUD exibir uma interface moderna e responsiva.

3. Lista Inicial
A aplicação deve iniciar com pelo menos 3 jogos cadastrados:
God of War
Elden Ring
Minecraft

4. CRUD Completo
O usuário deve conseguir:
Adicionar ao Final: Adicionar um novo jogo ao final da lista.
Adicionar ao Início: Adicionar um novo jogo ao início da lista.
Listar: Exibir todos os jogos dinamicamente.
Editar: Editar individualmente qualquer jogo.
Ao clicar em editar:
•	Solicitar novo valor.
•	Atualizar apenas o item selecionado.
Se o usuário:
•	cancelar a edição
ou
•	deixar o campo vazio
o item original deve permanecer sem alterações, manter o valor original.

Remover: Remover apenas o item selecionado e deve usar o índice do item.

REGRAS TÉCNICAS
Obrigatoriamente:
•	HTML
•	CSS
•	JavaScript 
Proibido:
•	React
•	Vue
•	Angular
•	Bootstrap
•	Tailwind
•	jQuery
•	Bibliotecas externas

ESTRUTURA DOS DADOS
Utilizar APENAS um array de strings para armazenar os dados.
Não utilizar objetos no array

ORGANIZAÇÃO DO CÓDIGO
Toda lógica deve estar organizada em funções nomeadas.
Exemplo:
realizarLogin()
renderizarLista()
adicionarInicio()
adicionarFinal()

Não deixar código solto fora das funções
Fora das funções, permitir apenas:
•	declaração de variáveis globais
•	chamada inicial da renderização
INTERFACE
Criar design profissional e moderna.
Características:
•	Interface moderna e estilizada
•	Tema gamer escuro
•	Gradientes modernos
•	Cards modernos para os jogos
•	Hover effects
•	Botões modernos e estilizados
•	Responsivo para celular e desktop
•	Boa hierarquia visual
•	Visual profissional e não genérico
Inspirado em:
•	Steam
•	Epic Games
•	Xbox App

EXPERIÊNCIA DO USUÁRIO
Exibir mensagens visuais para:
•	Login inválido
•	Campos vazios
•	Item vazio
Mensagens devem desaparecer automaticamente.

ACESSIBILIDADE
Utilizar:
•	labels
•	placeholders
•	contraste adequado
•	navegação clara

CRITÉRIOS DE QUALIDADE
O resultado final deve:
•	Funcionar sem erros.
•	Ser totalmente responsivo.
•	Ter código limpo.
•	Ter separação adequada entre HTML, CSS e JS.
•	Seguir rigorosamente todos os requisitos acadêmicos.
•	Não utilizar recursos avançados desnecessários.

Forneça o código completo de cada arquivo separadamente:
1.	index.html
2.	style.css
3.	script.js
4.	prompts.md
Não resuma nenhuma parte do código.

COMENTÁRIOS NO CÓDIGO
Adicionar comentários explicativos em todas as funções importantes.

---------------------------------------------------------------------------------------------------------

IAS utilizadas e sues problemas:

IA 1 - ChatGPT
Problemas encontrados:
- O design era aceitavel, porém menos moderno que as demais opções.
- Gerou documentação adicional que não havia sido solicitada.
- O sistema atendia aos requisitos, mas n goste de como algumas partes foram abordadas.

IA 2 - Claude
Prolemas encontrado:
- O unico probelma que eu tive com ele foi com um leve mudança que ele fez, mas foi facil de ajustar

IA 3 - Gemini
- O design ficou mais simples em comparação as demais IAs
- A organização do código poderia ser melhor.
- Uzou um metodo no codigo que eu não gostei.

IA Escolhida
Claude
Justificativa

Entre as três soluções avaliadas, a resposta do Claude foi escolhida como base para o desenvolvimento do projeto.

Os principais motivos foram:

- Melhor organização perfeita e detalista do código. 
- Estrutura mais limpa e fácil de manter.
- Interface visual mais moderna e profissional.
- Melhor utilização de cores, espaçamento e contraste.
- Melhor aproveitamento do tema abordado.
- Maior fidelidade às especificações solicitadas.
- Estrutura geral mais próxima de boas práticas de desenvolvimento.

Apesar de gerar documentação adicional não solicitada, a implementação principal foi a que apresentou melhor qualidade geral e exigiu menos ajustes para atender aos requisitos do projeto.