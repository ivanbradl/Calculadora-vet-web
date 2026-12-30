function lerNumero(id) {
  const texto = document.getElementById(id).value.trim().replace(",", ".");
  return Number(texto);
}

function formatar(numero, casas = 2) {
  return numero.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

function mostrar(id, mensagem, erro = false) {
  const elemento = document.getElementById(id);
  elemento.textContent = mensagem;
  elemento.classList.toggle("erro", erro);
}

function valoresValidos(...valores) {
  return valores.every((valor) => Number.isFinite(valor) && valor > 0);
}

document.getElementById("calcularDose").addEventListener("click", () => {
  const peso = lerNumero("pesoDose");
  const dose = lerNumero("dosePrescrita");
  const concentracao = lerNumero("concentracao");

  if (!valoresValidos(peso, dose, concentracao)) {
    mostrar("resultadoDose", "Preencha peso, dose prescrita e concentração com valores maiores que zero.", true);
    return;
  }

  const volume = (peso * dose) / concentracao;
  mostrar(
    "resultadoDose",
    `Volume: ${formatar(volume)} mL. Conferência: ${formatar(peso)} kg × ${formatar(dose)} mg/kg ÷ ${formatar(concentracao)} mg/mL.`
  );
});

document.getElementById("calcularFluido").addEventListener("click", () => {
  const peso = lerNumero("pesoFluido");
  const desidratacao = lerNumero("desidratacao");
  const manutencaoKgDia = lerNumero("manutencao");
  const horas = lerNumero("horasReposicao");

  if (!valoresValidos(peso, manutencaoKgDia, horas) || !Number.isFinite(desidratacao) || desidratacao < 0) {
    mostrar("resultadoFluido", "Confira os valores: peso, manutenção e horas devem ser maiores que zero; a desidratação pode ser zero.", true);
    return;
  }

  const deficitMl = peso * (desidratacao / 100) * 1000;
  const manutencaoMlDia = peso * manutencaoKgDia;
  const taxaMlHora = deficitMl / horas + manutencaoMlDia / 24;

  mostrar(
    "resultadoFluido",
    `Déficit: ${formatar(deficitMl, 0)} mL. Manutenção: ${formatar(manutencaoMlDia, 0)} mL/dia. Taxa aproximada no período informado: ${formatar(taxaMlHora)} mL/h.`
  );
});

document.getElementById("calcularRer").addEventListener("click", () => {
  const peso = lerNumero("pesoRer");

  if (!valoresValidos(peso)) {
    mostrar("resultadoRer", "Informe um peso maior que zero.", true);
    return;
  }

  const rerExponencial = 70 * Math.pow(peso, 0.75);
  const rerLinear = 30 * peso + 70;

  mostrar(
    "resultadoRer",
    `RER pela fórmula exponencial: ${formatar(rerExponencial, 0)} kcal/dia. Pela fórmula linear: ${formatar(rerLinear, 0)} kcal/dia.`
  );
});
