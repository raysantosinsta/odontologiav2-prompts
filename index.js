/* ==========================================================================
   KIT PRESTADOR ODONTO — Interactive Logic & 70 Prompts Dataset
   ========================================================================== */

const PROMPTS_DATA = [
  // MÓDULO 1: PROSPECÇÃO (15)
  {
    code: 'PROSP-01', module: 'PROSP', title: 'Auditoria-isca da bio',
    when: 'Antes da primeira abordagem',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Analise a bio [COLAR BIO] da clínica [NOME] e aponte o que impede o paciente de entender e agendar, além de possíveis riscos éticos.',
    format: 'Tabela problema, impacto, correção; depois uma bio reescrita de até 150 caracteres. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-02', module: 'PROSP', title: 'Raio-X do Perfil no Google',
    when: 'Clínica com ficha fraca no Google',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Avalie estes dados do perfil: categoria [CATEGORIA], nota [NOTA], nº de avaliações [N], fotos [N], horários e serviços [DADOS].',
    format: 'Nota de 0 a 10 por item e 5 correções em ordem de impacto. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-03', module: 'PROSP', title: 'Diagnóstico de 1 página',
    when: 'Para enviar como presente',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Transforme minhas observações [OBSERVAÇÕES] sobre a clínica [NOME] em um diagnóstico sem tom de crítica.',
    format: '1 página: 3 pontos fortes, 3 oportunidades, 1 próximo passo. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-04', module: 'PROSP', title: 'Lista de alvos',
    when: 'Início da semana',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Defina critérios para priorizar clínicas em [CIDADE/BAIRRO] para o serviço [SERVIÇO].',
    format: 'Planilha com colunas, pontuação de 1 a 5 e regra de corte. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-05', module: 'PROSP', title: 'Direct de abertura',
    when: 'Primeiro contato no Instagram',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Escreva mensagem citando a observação real [OBSERVAÇÃO] e oferecendo [ISCA], sem vender ainda.',
    format: '3 versões de até 300 caracteres. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-06', module: 'PROSP', title: 'WhatsApp para a clínica',
    when: 'Número comercial público',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Escreva abordagem que se identifica, diz o motivo e pede quem cuida do marketing. Meu nome [NOME], serviço [SERVIÇO].',
    format: '2 versões curtas e a resposta para "do que se trata?". Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-07', module: 'PROSP', title: 'Passar da recepção',
    when: 'A recepcionista filtra',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Crie roteiro para pedir o contato do gestor tratando a recepcionista como aliada, sem truques. Situação: [O QUE ELA DISSE].',
    format: 'Diálogo com 4 ramificações. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-08', module: 'PROSP', title: 'Visita presencial',
    when: 'Rota no bairro',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Roteiro de 60 segundos para a recepção, deixando o diagnóstico impresso para [DENTISTA/GESTOR].',
    format: 'Fala, pergunta final e o que anotar. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-09', module: 'PROSP', title: 'Áudio de 30 segundos',
    when: 'O decisor prefere áudio',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Escreva um áudio natural sobre a oportunidade [OPORTUNIDADE] para Dr(a). [NOME].',
    format: 'Texto falado com até 75 palavras. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-10', module: 'PROSP', title: 'E-mail para gestor',
    when: 'Redes e clínicas maiores',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: E-mail com assunto específico, uma observação [OBSERVAÇÃO] e pedido de 20 minutos.',
    format: '3 assuntos e corpo de até 120 palavras. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-11', module: 'PROSP', title: 'Follow-up dia 3',
    when: 'Sem resposta',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Retome trazendo uma ideia útil nova para [NOME DA CLÍNICA], sem cobrar resposta.',
    format: 'Mensagem de até 250 caracteres. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-12', module: 'PROSP', title: 'Follow-up dia 7',
    when: 'Ainda sem resposta',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Envie uma mini-sugestão pronta de conteúdo sobre [TEMA].',
    format: 'Mensagem mais a sugestão. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-13', module: 'PROSP', title: 'Follow-up dia 14',
    when: 'Encerramento',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Escreva despedida educada que deixa a porta aberta.',
    format: '2 versões. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-14', module: 'PROSP', title: 'Pedido de indicação',
    when: 'Contato com quem já confia em você',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Peça a [CONTATO] a apresentação a um dentista, sem pressionar.',
    format: 'Pedido e texto pronto para o contato encaminhar. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'PROSP-15', module: 'PROSP', title: 'Funil da semana',
    when: 'Toda sexta',
    task: 'Atue como um especialista em prospecção B2B para odontologia. Tarefa: Analise: abordagens [N], respostas [N], reuniões [N], fechamentos [N].',
    format: 'Taxas calculadas, gargalo e 3 testes para a próxima semana. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },

  // MÓDULO 2: FECHAMENTO (15)
  {
    code: 'FECH-01', module: 'FECH', title: 'Preparar a reunião',
    when: '1 dia antes',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Com os dados [DADOS DA CLÍNICA], levante hipóteses de problema em atração, agendamento e retorno.',
    format: 'Hipóteses e a pergunta que valida cada uma. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-02', module: 'FECH', title: 'Diagnóstico de 20 minutos',
    when: 'Reunião com o decisor',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Crie roteiro cobrindo agenda ociosa, origem dos pacientes, atendimento no WhatsApp e meta de [ESPECIALIDADE].',
    format: 'Roteiro por minuto com perguntas. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-03', module: 'FECH', title: 'Resumo pós-reunião',
    when: 'Até 2 horas depois',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Organize minhas anotações [ANOTAÇÕES].',
    format: 'Mensagem de resumo com dor, meta, próximo passo e data. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-04', module: 'FECH', title: 'Proposta em 3 planos',
    when: 'Após o diagnóstico',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Monte Essencial, Crescimento e Completo para [SERVIÇOS], com preços [PREÇOS] e capacidade de [HORAS] por mês.',
    format: 'Tabela de entregas, limites e indicação do plano adequado. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-05', module: 'FECH', title: 'Precificação',
    when: 'Antes da proposta',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Calcule o preço mínimo: horas [N], valor da hora [R$], ferramentas [R$], impostos [%], margem desejada [%].',
    format: 'Conta passo a passo e preço final. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-06', module: 'FECH', title: 'Escopo e contrato',
    when: 'Fechamento',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Redija minuta com escopo, prazos, aprovação prévia do dentista, responsabilidade pelo conteúdo, LGPD, pagamento e rescisão. Dados: [DADOS].',
    format: 'Cláusulas numeradas e aviso de que um advogado deve revisar. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-07', module: 'FECH', title: '"Já tenho agência"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Responda sem falar mal do concorrente e descubra o que falta. Contexto: [CONTEXTO].',
    format: 'Resposta, pergunta e proposta de teste. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-08', module: 'FECH', title: '"Vem tudo por indicação"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Mostre como a presença digital apoia a indicação, sem estatística inventada.',
    format: 'Resposta curta e 2 perguntas. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-09', module: 'FECH', title: '"Não tenho tempo de gravar"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Crie um formato de gravação de [N] minutos por mês para Dr(a). [NOME].',
    format: 'Resposta e rotina de gravação. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-10', module: 'FECH', title: '"Está caro"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Compare escopo e prioridade sem dar desconto automático. Plano [PLANO], valor [R$].',
    format: 'Perguntas e opção de reduzir escopo. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-11', module: 'FECH', title: '"Quero testar 15 dias"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Proponha um piloto pago com entregas e critério de sucesso que eu controle.',
    format: 'Termo do piloto em 1 página. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-12', module: 'FECH', title: '"O CFO proíbe marketing"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Explique que publicidade é permitida com limites e que a aprovação final é do dentista.',
    format: 'Resposta em linguagem simples. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-13', module: 'FECH', title: '"Vou pensar"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Descubra a dúvida real sem pressionar.',
    format: '3 perguntas e uma mensagem de retorno. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-14', module: 'FECH', title: '"Já tentei e não deu certo"',
    when: 'Objeção',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Investigue o que foi feito antes: [RELATO].',
    format: 'Roteiro de diagnóstico e plano com marcos. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'FECH-15', module: 'FECH', title: 'Boas-vindas do contrato',
    when: 'Assinou',
    task: 'Atue como um consultor comercial B2B para odontologia. Tarefa: Escreva a confirmação com próximos passos, datas e o que preciso receber de [CLÍNICA].',
    format: 'Mensagem e lista de pendências. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },

  // MÓDULO 3: ENTREGA & CFO (20)
  {
    code: 'CFO-01', module: 'CFO', title: 'Reel sobre implante',
    when: 'Conteúdo educativo',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Roteiro explicando o que é implante e quando procurar avaliação, na voz de Dr(a). [NOME].',
    format: 'Gancho, falas, texto de tela e legenda. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não divulgue preços, gratuidade ou formas de pagamento na publicidade; não prometa resultado; não use superlativos nem sensacionalismo. Não dê diagnóstico nem orientação clínica. Não use dados identificáveis de pacientes (LGPD). Não invente números, leis ou depoimentos: se faltar informação, pergunte antes.'
  },
  {
    code: 'CFO-02', module: 'CFO', title: 'Carrossel de facetas',
    when: 'Dúvidas frequentes',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Explique indicações e cuidados de facetas e lentes para revisão do dentista.',
    format: '7 telas e legenda. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não divulgue preços, gratuidade ou formas de pagamento; não prometa resultado; não use superlativos nem sensacionalismo; sem diagnóstico/orientação clínica ou dados de pacientes (LGPD).'
  },
  {
    code: 'CFO-03', module: 'CFO', title: 'Alinhadores',
    when: 'Público adulto',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Conteúdo sobre alinhadores e a importância do acompanhamento profissional.',
    format: 'Roteiro de 30 segundos. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Sem preços, gratuidade, promessas de resultado ou dados identificáveis (LGPD).'
  },
  {
    code: 'CFO-04', module: 'CFO', title: 'Clareamento',
    when: 'Mitos comuns',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Crie mitos e verdades sobre clareamento, marcando o que o dentista precisa confirmar.',
    format: '5 pares e legenda. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Sem preços, gratuidade, promessas de resultado ou dados identificáveis (LGPD).'
  },
  {
    code: 'CFO-05', module: 'CFO', title: 'Ortodontia infantil',
    when: 'Pais como público',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Explique quando buscar uma primeira avaliação.',
    format: 'Carrossel de 6 telas. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Sem preços, gratuidade, promessas de resultado ou dados identificáveis (LGPD).'
  },
  {
    code: 'CFO-06', module: 'CFO', title: 'Prevenção',
    when: 'Manter a agenda ativa',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Conteúdo sobre retorno periódico e limpeza.',
    format: '3 ideias com roteiro. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Sem preços, gratuidade, promessas de resultado ou dados identificáveis (LGPD).'
  },
  {
    code: 'CFO-07', module: 'CFO', title: 'Medo de dentista',
    when: 'Criar acolhimento',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Mostre como a clínica acolhe pacientes ansiosos, somente com práticas reais: [PRÁTICAS].',
    format: 'Reel e legenda. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Sem preços, gratuidade, promessas de resultado ou dados identificáveis (LGPD).'
  },
  {
    code: 'CFO-08', module: 'CFO', title: 'Bastidores',
    when: 'Humanizar',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Ideias sobre equipe, biossegurança e estrutura, sem expor pacientes.',
    format: '10 ideias com enquadramento. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Sem dados identificáveis de pacientes (LGPD).'
  },
  {
    code: 'CFO-09', module: 'CFO', title: 'Calendário do mês',
    when: 'Planejamento',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Calendário para [ESPECIALIDADES], [N] posts por semana, mês [MÊS].',
    format: 'Tabela data, formato, tema, objetivo. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-10', module: 'CFO', title: 'Roteiro de gravação em lote',
    when: 'Dia de gravação',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Organize os temas [TEMAS] para gravar em uma sessão.',
    format: 'Ordem, falas e checklist. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-11', module: 'CFO', title: 'Anúncio no Meta',
    when: 'Captação local',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Textos sobre [SERVIÇO] em [CIDADE], convidando para avaliação, sem atributos pessoais sensíveis.',
    format: '3 textos, 3 títulos e sugestão de criativo. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-12', module: 'CFO', title: 'Anúncio no Google',
    when: 'Busca local',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Campanha para [SERVIÇO] em [BAIRRO/CIDADE].',
    format: 'Palavras-chave, negativas, 10 títulos de 30 caracteres e 4 descrições de 90. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-13', module: 'CFO', title: 'Landing page',
    when: 'Destino do anúncio',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Estruture página para [SERVIÇO] com identificação do responsável e CRO, endereço e botão de agendamento.',
    format: 'Seções com texto. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-14', module: 'CFO', title: 'Antes e depois: checagem',
    when: 'Dentista pediu para postar',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Verifique: publica o perfil pessoal do cirurgião-dentista que fez o caso? Há termo assinado? Só diagnóstico e resultado final, com nome e CRO? Dados: [RESPOSTAS]. Perfil de clínica não publica.',
    format: 'Aprovado ou reprovado, com o que falta. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-15', module: 'CFO', title: 'Perfil PF x PJ',
    when: 'Dois perfis',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Adapte o conteúdo [CONTEÚDO] para o perfil do dentista e para o da clínica.',
    format: 'Duas versões e diferenças. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-16', module: 'CFO', title: 'Responder comentários',
    when: 'Perguntas de preço ou clínicas',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Crie respostas que convidam para o canal privado sem avaliar o caso nem citar valor.',
    format: '10 respostas. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-17', module: 'CFO', title: 'Post do Google',
    when: 'Manter ficha ativa',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Atualizações sobre [ASSUNTO].',
    format: '4 posts curtos. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-18', module: 'CFO', title: 'Reaproveitamento',
    when: 'Poupar horas',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Transforme esta fala do dentista [TRANSCRIÇÃO] em várias peças.',
    format: 'Reel, carrossel, 3 stories, legenda. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-19', module: 'CFO', title: 'Briefing de criativo',
    when: 'Passar ao designer',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Briefing para a peça [PEÇA].',
    format: 'Objetivo, texto, hierarquia, formato e proibições. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },
  {
    code: 'CFO-20', module: 'CFO', title: 'Auditor ético',
    when: 'Antes de publicar tudo',
    task: 'Atue como um estrategista de conteúdo odontológico. Tarefa: Revise a peça [COLAR TEXTO E DESCREVER IMAGEM] linha por linha.',
    format: 'Trecho, risco, norma a conferir, reescrita e veredito para o dentista aprovar. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019.'
  },

  // MÓDULO 4: RETENÇÃO (15)
  {
    code: 'RET-01', module: 'RET', title: 'Onboarding',
    when: 'Primeira semana',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Questionário sobre serviços, responsável técnico, CRO, tom, acessos e aprovações da [CLÍNICA].',
    format: 'Formulário e cronograma de 14 dias. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-02', module: 'RET', title: 'Acordo de aprovação',
    when: 'Antes de publicar',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Defina quem aprova, prazo, canal e o que acontece se atrasar.',
    format: 'Termo de 1 página. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-03', module: 'RET', title: 'Relatório mensal',
    when: 'Renovação',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Traduza as métricas [MÉTRICAS] em linguagem de dono de clínica, sem atribuir o que não foi medido.',
    format: 'Resumo, o que funcionou, o que não, próximo mês. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-04', module: 'RET', title: 'Planilha de origem',
    when: 'Provar resultado',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Crie controle de contato, origem, agendou, compareceu, sem dados clínicos.',
    format: 'Colunas, preenchimento e fórmulas. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-05', module: 'RET', title: 'Lead chega e não fecha',
    when: 'Reclamação',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Analise o atendimento: tempo de resposta [TEMPO], conversa anonimizada [CONVERSA].',
    format: 'Falhas, mensagens melhores e meta de resposta. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-06', module: 'RET', title: 'Reunião de resultados',
    when: 'Mensal',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Pauta de 30 minutos com os dados [DADOS].',
    format: 'Pauta e perguntas de decisão. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-07', module: 'RET', title: 'Cliente insatisfeito',
    when: 'Risco de cancelar',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Responda à queixa [QUEIXA] reconhecendo fatos e propondo plano de 30 dias.',
    format: 'Mensagem e plano. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-08', module: 'RET', title: 'Upsell',
    when: 'Resultado estável',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Proponha [NOVO SERVIÇO] ligado a um problema observado [PROBLEMA].',
    format: 'Argumento, escopo e conversa. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-09', module: 'RET', title: 'Depoimento do cliente',
    when: 'Após uma vitória',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Peça ao dono da clínica um depoimento sobre o SEU serviço, com autorização de uso.',
    format: 'Pedido e 3 perguntas. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-10', module: 'RET', title: 'Recepção: "quanto custa?"',
    when: 'Kit para a clínica',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Resposta privada e acolhedora que explica que o valor depende de avaliação. Clínica [NOME].',
    format: '3 versões de WhatsApp. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-11', module: 'RET', title: 'Recepção: confirmação',
    when: 'Véspera da consulta',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Mensagem com [DATA] e [HORA], sem citar o procedimento.',
    format: 'Confirmação e lembrete. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-12', module: 'RET', title: 'Recepção: falta',
    when: 'Paciente não veio',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Mensagem sem culpa para remarcar.',
    format: '2 versões. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-13', module: 'RET', title: 'Recepção: reativação',
    when: 'Paciente que autorizou contato e sumiu',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Convite para retorno de rotina, com opção de não receber mais.',
    format: 'Mensagem e regra de frequência. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-14', module: 'RET', title: 'Ex-cliente',
    when: 'Contrato encerrado há meses',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Retome contato com um ex-cliente, reconhecendo o motivo da saída [MOTIVO] e mostrando o que mudou de fato [MUDANÇA].',
    format: 'Mensagem curta e proposta de conversa. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },
  {
    code: 'RET-15', module: 'RET', title: 'Recepção: pedido de avaliação',
    when: 'Após atendimento',
    task: 'Atue como um gestor de sucesso do cliente para agências de odontologia. Tarefa: Peça avaliação honesta no Google, sem recompensa e sem filtrar insatisfeitos.',
    format: 'Mensagem curta. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'não invente dados, cases nem resultados; não prometa número de pacientes ou faturamento; não use dados de pacientes (LGPD); se faltar informação, pergunte antes.'
  },

  // MÓDULO 5: ASSISTENTES FIXOS (5)
  {
    code: 'SYS-01', module: 'SYS', title: 'Caçador de clínicas',
    when: 'Cole nas instruções de um Gem ou Projeto',
    task: 'Atue como um assistente permanente que primeiro pergunta o contexto e depois executa. Tarefa: Sempre que eu enviar um perfil, faça auditoria, nota de prioridade e abordagem.',
    format: 'Diagnóstico, prioridade e mensagem. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não divulgue preços, gratuidade ou formas de pagamento; não prometa resultado; não use superlativos nem sensacionalismo; sem diagnóstico clínico; sem dados identificáveis de pacientes (LGPD).'
  },
  {
    code: 'SYS-02', module: 'SYS', title: 'Closer B2B',
    when: 'Cole nas instruções',
    task: 'Atue como um assistente permanente que primeiro pergunta o contexto e depois executa. Tarefa: Conduza diagnóstico, proposta e objeções do meu serviço [SERVIÇO], com preços [TABELA].',
    format: 'Resposta pronta e próximo passo. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não divulgue preços, gratuidade ou formas de pagamento na publicidade; sem dados identificáveis de pacientes (LGPD).'
  },
  {
    code: 'SYS-03', module: 'SYS', title: 'Diretor de conteúdo',
    when: 'Cole nas instruções',
    task: 'Atue como um assistente permanente que primeiro pergunta o contexto e depois executa. Tarefa: Planeje e escreva conteúdo da clínica [DADOS].',
    format: 'Peça pronta para aprovação do dentista. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Sem preços, gratuidade, promessas de resultado ou dados identificáveis de pacientes (LGPD).'
  },
  {
    code: 'SYS-04', module: 'SYS', title: 'Revisor de conformidade',
    when: 'Anexe os textos oficiais do CFO',
    task: 'Atue como um assistente permanente que primeiro pergunta o contexto e depois executa. Tarefa: Revise peças usando só os documentos anexados e avise quando a regra não estiver neles.',
    format: 'Veredito, trecho da fonte e reescrita. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Não invente números, leis ou depoimentos: se faltar informação, pergunte antes.'
  },
  {
    code: 'SYS-05', module: 'SYS', title: 'Consultor de retenção',
    when: 'Cole nas instruções',
    task: 'Atue como um assistente permanente que primeiro pergunta o contexto e depois executa. Tarefa: Acompanhe clientes, sinalize risco de cancelamento e sugira ações a partir de [DADOS].',
    format: 'Semáforo por cliente e plano da semana. Escreva em português do Brasil, direto e pronto para usar.',
    rules: 'siga o Código de Ética Odontológica (CFO 118/2012 e alterações) e a Resolução CFO 196/2019. Sem dados identificáveis de pacientes (LGPD).'
  }
];

const SCENARIO_META = {
  prosp: {
    tag: 'Módulo 1 · Prospecção',
    title: 'Achar a clínica e chegar no decisor sem truques',
    desc: 'Da auditoria da bio e do Perfil no Google ao roteiro de recepção, áudio de 30s, e-mail para gestor e follow-up nos dias 3, 7 e 14.',
    codes: ['PROSP-01', 'PROSP-03', 'PROSP-07', 'PROSP-15']
  },
  fech: {
    tag: 'Módulo 2 · Fechamento',
    title: 'Reunião de 20 minutos, proposta em 3 planos e objeções',
    desc: 'Prepare a call, precifique com margem, monte proposta Essencial/Crescimento/Completo e responda objeções reais sem dar desconto automático.',
    codes: ['FECH-02', 'FECH-04', 'FECH-07', 'FECH-12']
  },
  cfo: {
    tag: 'Módulo 3 · Entrega & CFO',
    title: 'Conteúdo e anúncios com revisão ética embutida',
    desc: 'Roteiros de Reels, carrosséis, Meta e Google Ads, checagem de antes e depois (CFO 196/2019) e Auditor Ético linha por linha.',
    codes: ['CFO-01', 'CFO-11', 'CFO-14', 'CFO-20']
  },
  ret: {
    tag: 'Módulo 4 · Retenção',
    title: 'Onboarding, prova de origem e kit de recepção',
    desc: 'Padronize aprovação, traduza métricas para dono de clínica, melhore o atendimento no WhatsApp e entregue mensagens prontas para a recepção.',
    codes: ['RET-01', 'RET-03', 'RET-04', 'RET-10']
  },
  sys: {
    tag: 'Módulo 5 · Assistentes Fixos',
    title: '5 especialistas permanentes para Gems ou Projetos',
    desc: 'Cole uma única vez nas instruções do Gemini Gem ou ChatGPT/Claude Project para ter diagnóstico, closer, diretor de conteúdo e revisor.',
    codes: ['SYS-01', 'SYS-02', 'SYS-04', 'SYS-05']
  }
};

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const heroCycle = document.getElementById('heroCycle');
const copyToast = document.getElementById('copyToast');

// Helper: Copy to clipboard + toast
function copyPrompt(promptObj) {
  const fullText = `${promptObj.code} · ${promptObj.title}\nQuando usar: ${promptObj.when}\n\n${promptObj.task}\nFormato da resposta: ${promptObj.format}\nRegras: ${promptObj.rules}`;
  navigator.clipboard?.writeText(fullText).catch(() => {});
  copyToast.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    copyToast.hidden = true;
  }, 2600);
}

// 1. Navbar Scroll Morph & Floating Bar Visibility
const floatingBar = document.getElementById('floatingBar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('is-scrolled');
  } else {
    navbar.classList.remove('is-scrolled');
  }
  if (floatingBar) {
    floatingBar.classList.toggle('is-visible', window.scrollY > 360);
  }
});

// Mobile Drawer
mobileMenuBtn?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  const isHidden = mobileDrawer.hidden;
  mobileDrawer.hidden = !isHidden;
  mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
});

mobileDrawer?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// 2. Hero Cycling Words
const heroPhrases = [
  'prospectar clínicas',
  'fechar contratos',
  'publicar dentro do CFO',
  'reter clientes por meses'
];
let phraseIdx = 0;
setInterval(() => {
  phraseIdx = (phraseIdx + 1) % heroPhrases.length;
  if (heroCycle) {
    heroCycle.textContent = heroPhrases[phraseIdx];
  }
}, 2600);

// 3. Floating Bar Cycling Prompt Preview
const floatingPromptExample = document.getElementById('floatingPromptExample');
const floatingExamples = [
  'PROSP-01 · Auditoria-isca da bio da clínica...',
  'FECH-04 · Proposta em 3 planos com limites...',
  'CFO-14 · Checagem de antes e depois (196/2019)...',
  'RET-10 · Recepção: "quanto custa?" no WhatsApp...'
];
let floatIdx = 0;
setInterval(() => {
  floatIdx = (floatIdx + 1) % floatingExamples.length;
  if (floatingPromptExample) {
    floatingPromptExample.textContent = floatingExamples[floatIdx];
  }
}, 3200);

// 4. Scenario Tabs
const scenarioButtons = document.querySelectorAll('.cv-scenarios button');
const scenarioModuleTag = document.getElementById('scenarioModuleTag');
const scenarioWhen = document.getElementById('scenarioWhen');
const scenarioTitle = document.getElementById('scenarioTitle');
const scenarioDesc = document.getElementById('scenarioDesc');
const scenarioList = document.getElementById('scenarioList');
const scenarioCode = document.getElementById('scenarioCode');
const scenarioPromptText = document.getElementById('scenarioPromptText');
const copyScenarioBtn = document.getElementById('copyScenarioBtn');

let currentScenarioPrompt = PROMPTS_DATA[0];

function renderScenarioPrompt(code) {
  const p = PROMPTS_DATA.find(item => item.code === code) || PROMPTS_DATA[0];
  currentScenarioPrompt = p;
  scenarioCode.textContent = p.code;
  scenarioWhen.textContent = `Quando usar: ${p.when}`;
  scenarioPromptText.innerHTML = `<strong>${p.title}</strong><br><br>${p.task}<br><br><strong>Formato da resposta:</strong> ${p.format}`;
  scenarioList.querySelectorAll('.cv-visual-item').forEach(el => {
    el.classList.toggle('is-active', el.dataset.code === p.code);
  });
}

function renderScenarioTab(key) {
  const meta = SCENARIO_META[key];
  if (!meta) return;
  scenarioModuleTag.textContent = meta.tag;
  scenarioTitle.textContent = meta.title;
  scenarioDesc.textContent = meta.desc;

  scenarioList.innerHTML = '';
  meta.codes.forEach((code, idx) => {
    const p = PROMPTS_DATA.find(item => item.code === code);
    if (!p) return;
    const item = document.createElement('button');
    item.type = 'button';
    item.className = `cv-visual-item${idx === 0 ? ' is-active' : ''}`;
    item.dataset.code = p.code;
    item.innerHTML = `<div><strong>${p.code} · ${p.title}</strong><span>${p.when}</span></div><span>→</span>`;
    item.addEventListener('click', () => renderScenarioPrompt(p.code));
    scenarioList.appendChild(item);
  });

  renderScenarioPrompt(meta.codes[0]);
}

scenarioButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    scenarioButtons.forEach(b => {
      b.classList.remove('is-active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-selected', 'true');
    renderScenarioTab(btn.dataset.scenario);
  });
});

copyScenarioBtn?.addEventListener('click', () => copyPrompt(currentScenarioPrompt));
renderScenarioTab('prosp');

// 5. 7-Day Roadmap Auto-Rotation
const roadmapCards = document.querySelectorAll('.cv-roadmap-card');
const roadmapPlayBtn = document.getElementById('roadmapPlayBtn');
let roadmapIdx = 0;
let roadmapPaused = false;

function activateDay(index) {
  roadmapIdx = index;
  roadmapCards.forEach((c, i) => c.classList.toggle('is-active', i === index));
}

roadmapCards.forEach((card, idx) => {
  card.addEventListener('click', () => {
    activateDay(idx);
  });
});

setInterval(() => {
  if (!roadmapPaused) {
    activateDay((roadmapIdx + 1) % roadmapCards.length);
  }
}, 3200);

roadmapPlayBtn?.addEventListener('click', () => {
  roadmapPaused = !roadmapPaused;
  roadmapPlayBtn.textContent = roadmapPaused ? 'Retomar rotação' : 'Pausar rotação';
});

// 6. Interactive Hub Module Counter
const hubNodes = document.querySelectorAll('.cv-hub-node');
const selectedPromptsCount = document.getElementById('selectedPromptsCount');
const selectedModulesSummary = document.getElementById('selectedModulesSummary');

function updateHubSummary() {
  let total = 0;
  const names = [];
  hubNodes.forEach(node => {
    if (node.classList.contains('is-selected')) {
      total += Number(node.dataset.count || 0);
      names.push(node.dataset.name);
    }
  });
  selectedPromptsCount.textContent = `${total} de 70 prompts ativos`;
  selectedModulesSummary.textContent = names.length ? names.join(' · ') : 'Nenhum módulo selecionado';
}

hubNodes.forEach(node => {
  node.addEventListener('click', () => {
    node.classList.toggle('is-selected');
    updateHubSummary();
  });
});

// 7. Workspace Explorer (All 70 Prompts)
const explorerTabs = document.querySelectorAll('#explorerTabs button');
const promptSearchInput = document.getElementById('promptSearchInput');
const promptListEl = document.getElementById('promptList');
const promptDetailEl = document.getElementById('promptDetail');

let activeFilter = 'ALL';
let activePromptCode = 'PROSP-01';

function renderPromptDetail(p) {
  if (!p) {
    promptDetailEl.innerHTML = '<p>Nenhum prompt encontrado para esta busca.</p>';
    return;
  }
  activePromptCode = p.code;
  promptDetailEl.innerHTML = `
    <div class="cv-detail-head">
      <div>
        <div class="cv-detail-meta">
          <span class="cv-detail-code">${p.code}</span>
          <span class="cv-detail-when">Quando usar: ${p.when}</span>
        </div>
        <h3>${p.title}</h3>
      </div>
      <button type="button" class="cv-start" id="explorerCopyBtn">Copiar prompt</button>
    </div>
    <div class="cv-detail-box">${p.task}\n\n<strong>Formato da resposta:</strong> ${p.format}</div>
    <div class="cv-detail-rules"><strong>Regras embutidas:</strong> ${p.rules}</div>
  `;
  document.getElementById('explorerCopyBtn')?.addEventListener('click', () => copyPrompt(p));
}

function renderExplorerList() {
  const query = (promptSearchInput?.value || '').trim().toLowerCase();
  const filtered = PROMPTS_DATA.filter(p => {
    const matchesModule = activeFilter === 'ALL' || p.module === activeFilter;
    const matchesQuery = !query ||
      p.code.toLowerCase().includes(query) ||
      p.title.toLowerCase().includes(query) ||
      p.when.toLowerCase().includes(query) ||
      p.task.toLowerCase().includes(query);
    return matchesModule && matchesQuery;
  });

  promptListEl.innerHTML = '';
  if (!filtered.length) {
    renderPromptDetail(null);
    return;
  }

  const currentStillVisible = filtered.find(p => p.code === activePromptCode) || filtered[0];
  filtered.forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cv-prompt-row${p.code === currentStillVisible.code ? ' is-active' : ''}`;
    btn.innerHTML = `
      <div class="cv-prompt-row-top">
        <span>${p.code}</span>
        <span>${p.when}</span>
      </div>
      <strong>${p.title}</strong>
    `;
    btn.addEventListener('click', () => {
      promptListEl.querySelectorAll('.cv-prompt-row').forEach(el => el.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderPromptDetail(p);
    });
    promptListEl.appendChild(btn);
  });

  renderPromptDetail(currentStillVisible);
}

explorerTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    explorerTabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    activeFilter = tab.dataset.filter;
    renderExplorerList();
  });
});

promptSearchInput?.addEventListener('input', renderExplorerList);
renderExplorerList();

// Footer jump links to explorer
document.querySelectorAll('[data-jump]').forEach(link => {
  link.addEventListener('click', () => {
    const filter = link.dataset.jump;
    explorerTabs.forEach(t => {
      t.classList.toggle('is-active', t.dataset.filter === filter);
    });
    activeFilter = filter;
    renderExplorerList();
  });
});

// 8. Marquee Pause Toggle
const marqueeToggleBtn = document.getElementById('marqueeToggleBtn');
const cfoMarqueeTrack = document.getElementById('cfoMarqueeTrack');
marqueeToggleBtn?.addEventListener('click', () => {
  const paused = cfoMarqueeTrack.classList.toggle('is-paused');
  marqueeToggleBtn.textContent = paused ? 'Retomar' : 'Pausar';
});

// 9. Assistants Showcase (Module 5)
const assistantTabs = document.querySelectorAll('#assistantTabs button');
const assistantPanel = document.getElementById('assistantPanel');

function renderAssistant(code) {
  const p = PROMPTS_DATA.find(item => item.code === code) || PROMPTS_DATA.find(item => item.code === 'SYS-01');
  if (!p) return;
  assistantPanel.innerHTML = `
    <div>
      <span class="cv-detail-code">${p.code}</span>
      <h3 style="font-size: 28px; margin: 12px 0 8px; letter-spacing: -0.03em;">${p.title}</h3>
      <p style="color: var(--gray); margin-bottom: 18px;"><strong>Quando usar:</strong> ${p.when}</p>
      <p style="color: var(--gray); font-size: 14px; margin-bottom: 22px;"><strong>Formato da resposta:</strong> ${p.format}</p>
      <button type="button" class="cv-start" id="copyAssistantBtn">Copiar instruções do assistente</button>
    </div>
    <div class="cv-scenario-dark" style="margin: 0;">
      <div class="cv-dark-prompt">${p.task}</div>
      <div class="cv-dark-rules">
        <div class="cv-rule-item">
          <span class="cv-check-lime">✓</span>
          <span>${p.rules}</span>
        </div>
      </div>
    </div>
  `;
  document.getElementById('copyAssistantBtn')?.addEventListener('click', () => copyPrompt(p));
}

assistantTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    assistantTabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    renderAssistant(tab.dataset.sys);
  });
});

renderAssistant('SYS-01');
