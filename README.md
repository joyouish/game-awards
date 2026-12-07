# The Game Awards — Community Predictions

Site estático e responsivo para um bolão comunitário. A interface usa HTML, CSS e JavaScript sem dependências ou etapa de build.

## Estado atual

- O conteúdo em data.js está marcado como demonstrativo. Substitua categorias e indicados pela lista aprovada pelo organizador.
- As dez apostas extras e a regra de até três seleções estão configuradas.
- O envio começa desativado. A interface só mostra sucesso quando um endpoint responde com HTTP de sucesso e JSON contendo ok igual a true.
- Nenhuma resposta é gravada no navegador, no repositório ou publicada em uma página de ranking.
- Não há integração real configurada ainda. Para conectar Google Forms com confirmação confiável, este protótipo espera um endpoint de Apps Script que grave a resposta e devolva uma confirmação JSON. Um formulário Google comum não é tratado como sucesso apenas porque o navegador tentou enviar.

## Atualizar uma edição

1. Edite data.js.
2. Troque editionLabel pela edição desejada.
3. Em categories, configure cada categoria com um id estável, nome e lista de nominees. O site exige uma escolha por categoria.
4. Ajuste scoring se necessário.
5. Preserve ou altere extraBets conforme a lista final do organizador.
6. Para habilitar envios, configure submission.endpointUrl com o endpoint HTTPS publicado do Apps Script e mantenha successField como ok. O endpoint deve validar o limite de extras, gravar a resposta na planilha e retornar JSON com ok igual a true somente depois da gravação. Não coloque chaves, tokens ou credenciais no JavaScript público.

## Publicar com GitHub Pages

1. Abra Settings e depois Pages no repositório.
2. Em Build and deployment, selecione Deploy from a branch.
3. Selecione a branch main e a pasta /(root), depois salve.
4. Aguarde o deploy e teste o endereço público no desktop e no celular.

A URL esperada para este repositório é https://joyouish.github.io/game-awards/. Ela só deve ser considerada publicada depois que o deploy aparecer como concluído e a página responder publicamente.

## Desenvolvimento local

Abra index.html em um navegador. Como o envio só é ativado quando o endpoint está configurado, não há risco de os dados demonstrativos serem enviados por engano.
