const fields = {
    advogadoAgendamento: "advogadoAgendamento",
    dataAgendamento: "dataAgendamento",
    horarioAgendamento: "horarioAgendamento"
}

//const placesAppointmentsList = ["AASM", "ÁGUAS LINDAS", "ARACAJU", "ESTÂNCIA", "NOVO GAMA", "PORTO RICO", "SANTA MARIA", "CÁRITAS DF", "SANTO ANTÔNIO GO", "TAGUATINGA", "TOBIAS BARRETO", "VALPARAÍSO", "VIRTUAL - SE", "VIRTUAL - BSB", "PEDRINHAS", "JAPARATUBA", "ITAPORANGA", "CONDE", "CAPELA", "CARMÓPOLIS", "ARACAJU - SERVIDOR"]

const atendimentos = {
    "AASM": {
        hasFollowUp: true,
        items: {
            data: {
                top: "70%",
                left: "0",
            },
            horario: {
                top: "169%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "57.141px",
        color: "#FFFFFF"
    },
    "ÁGUAS LINDAS": {
        hasFollowUp: true,
        items: {
            data: {
                top: "35%",
                left: "0",
            },
            horario: {
                top: "85%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "ARACAJU": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "68%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "35.5%",
        left: "0",
        fields: [fields.advogadoAgendamento, fields.dataAgendamento, fields.horarioAgendamento],
        height: "171.422px",
        color: "#FFFFFF"
    },
    "ARACAJU - SERVIDOR": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "68%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "35.5%",
        left: "0",
        fields: [fields.advogadoAgendamento, fields.dataAgendamento, fields.horarioAgendamento],
        height: "171.422px",
        color: "#FFFFFF"
    },
    "CAPELA": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "85%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "CÁRITAS SANTA MARIA DF": {
        hasFollowUp: true,
        items: {
            data: {
                top: "69%",
                left: "0",
            },
            horario: {
                top: "169%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "57.141px",
        color: "#FFFFFF"
    },
    "CARMÓPOLIS": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "85%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "CONDE": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "85%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "ESTÂNCIA": {
        hasFollowUp: true,
        items: {
            data: {
                top: "51%",
                left: "0",
            },
            horario: {
                top: "101.5%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "41.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
    },
    "ITAPORANGA": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "85%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "JAPARATUBA": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "85%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "NOVO GAMA": {
        hasFollowUp: true,
        items: {
            data: {
                top: "68.5%",
                left: "0",
            },
            horario: {
                top: "170%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "57.141px",
        color: "#FFFFFF"
    },
    "PEDRINHAS": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "85%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "PORTO RICO": {
        hasFollowUp: true,
        items: {
            data: {
                top: "69%",
                left: "0",
            },
            horario: {
                top: "170%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "57.141px",
        color: "#FFFFFF"
    },
    "SANTA MARIA": {
        hasFollowUp: true,
        items: {
            data: {
                top: "51.5%",
                left: "0",
            },
            horario: {
                top: "101.5%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "41.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "SANTO ANTÔNIO GO": {
        hasFollowUp: true,
        items: {
            data: {
                top: "69%",
                left: "0",
            },
            horario: {
                top: "169%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "57.141px",
        color: "#FFFFFF"
    },
    "TAGUATINGA": {
        hasFollowUp: true,
        items: {
            data: {
                top: "34.5%",
                left: "0",
            },
            horario: {
                top: "85%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "TOBIAS BARRETO": {
        hasFollowUp: true,
        items: {
            data: {
                top: "51.5%",
                left: "0",
            },
            horario: {
                top: "101.5%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "41.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "114.281px",
        color: "#FFFFFF"
    },
    "VALPARAÍSO": {
        hasFollowUp: true,
        items: {
            data: {
                top: "69%",
                left: "0",
            },
            horario: {
                top: "169%",
                left: "0",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "39.5%",
        left: "0",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "57.141px",
        color: "#FFFFFF"
    },
    "VIRTUAL - BSB": {
        hasFollowUp: true,
        items: {
            data: {
                top: "660%",
                left: "26%",
            },
            horario: {
                top: "660%",
                left: "48%",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "72.9%",
        left: "26%",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "57.141px",
        color: "#0c1c3e"
    },
    "VIRTUAL - SE": {
        hasFollowUp: true,
        items: {
            data: {
                top: "660%",
                left: "26%",
            },
            horario: {
                top: "660%",
                left: "48%",    
            },
            advogado: {
                top: "0%",
                left: "0%"
            }
        },
        top: "72.9%",
        left: "26%",
        fields: [fields.dataAgendamento, fields.horarioAgendamento],
        height: "57.141px",
        color: "#0c1c3e"
    },
}

const tiposAtendimentos = {
    "AASM - DF": { local: "AASM", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO - SERVIDOR PUBLICO": { local: "ARACAJU - SERVIDOR", natureza: "PREVIDENCIÁRIO", advogado: "DRA. SARA" },
    "ATENDIMENTO ÁGUAS LINDAS - GO": { local: "ÁGUAS LINDAS", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO CAPELA - SE": { local: "CAPELA", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO CARMÓPOLIS - SE": { local: "CARMÓPOLIS", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO CÍVEL": { local: "ARACAJU", natureza: "CÍVEL", advogado: "CÍVEL" },
    "ATENDIMENTO CÍVEL - (LUDOPATIA)": { local: "ARACAJU", natureza: "CÍVEL", advogado: "CÍVEL" },
    "ATENDIMENTO CÍVEL VIRTUAL": { local: "VIRTUAL - SE", natureza: "CÍVEL", advogado: "CÍVEL" },
    "ATENDIMENTO CONDE - BA": { local: "CONDE", natureza: "CÍVEL", advogado: "CÍVEL" },
    "ATENDIMENTO DR. DIEGO": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "DR. DIEGO" },
    "ATENDIMENTO DR. FABIO": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "DR. FABIO" },
    "ATENDIMENTO DR. MARCUS": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "DR. MARCUS" },
    "ATENDIMENTO DRA. SARA": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "DRA. SARA" },
    "ATENDIMENTO ESTÂNCIA - SE": { local: "ESTÂNCIA", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO ITAPORANGA - SE": { local: "ITAPORANGA", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO JAPARATUBA - SE": { local: "JAPARATUBA", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO PEDRINHAS - SE": { local: "PEDRINHAS", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO PLANTONISTA (TESTE)": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "PREVIDENCIÁRIO - ( 1º VEZ ) - TERÇA Á TARDE": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO SANTA MARIA (Filial Aju)": { local: "SANTA MARIA", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO TAGUATINGA - DF": { local: "TAGUATINGA", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO TOBIAS BARRETO - SE": { local: "TOBIAS BARRETO", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO VIRTUAL FILIAIS DF": { local: "VIRTUAL - BSB", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO VIRTUAL TRABALHISTA": { local: "VIRTUAL - SE", natureza: "TRABALHISTA", advogado: "TRABALHISTA" },
    "ATENDIMENTO TRABALHISTA": { local: "ARACAJU", natureza: "TRABALHISTA", advogado: "TRABALHISTA" },
    "CÁRITAS - SANTA MARIA - DF": { local: "CÁRITAS SANTA MARIA DF", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "DR FÁBIO (Filial Santa Maria Aracaju)": { local: "SANTA MARIA", natureza: "PREVIDENCIÁRIO", advogado: "DR. FABIO" },
    "NOVO GAMA - DF": { local: "NOVO GAMA", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ORIENTAÇÃO DE AUDIÊNCIA": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "PORTO RICO - DF": { local: "PORTO RICO", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "PREVIDENCIÁRIO - VIRTUAL": { local: "VIRTUAL - SE", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "PREVIDENCIÁRIO - QUARTA-FEIRA DE MANHÃ": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "PREVIDENCIÁRIO QUINTA-FEIRA DE TARDE": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "PREVIDENCIÁRIO SEGUNDA E QUARTA-FEIRA DE MANHÃ": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO PREVIDENCIÁRIO - ( 1º VEZ )": { local: "ARACAJU", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "SANTO ANTONIO DO DESCOBERTO - GO": { local: "SANTO ANTÔNIO GO", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "TRABALHISTA Stª. Mª. (Filial Aju)": { local: "SANTA MARIA", natureza: "TRABALHISTA", advogado: "TRABALHISTA" },
    "VALPARAÍSO - DF": { local: "VALPARAÍSO", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "VIRTUAL - BSB": { local: "VIRTUAL - BSB", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "VIRTUAL - SE": { local: "VIRTUAL - SE", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
    "ATENDIMENTO VIRTUAL - (CLOSER)": { local: "VIRTUAL - SE", natureza: "PREVIDENCIÁRIO", advogado: "PREVIDENCIÁRIO" },
}

function removeListBackgroundPhotoGen() {
    const lastBackground = document.querySelector("#backgroundFollow")

    if (lastBackground) {
        lastBackground.remove()
    }
}

function createPopupPhotoGenerator() {
    removeListBackgroundPhotoGen()

    const movePopupPhotoGenerator = (background) => {
        background.style.top = window.scrollY + "px"
    }

    const background = document.createElement("div")
    const popup = document.createElement("div")

    background.addEventListener("click", event => {
        if (event.target === background) {
            background.remove()
            showScrollBar()
        }
    })
    
    document.body.append(background)
    background.append(popup)

    background.id = "backgroundFollow"
    background.style.zIndex = 10
    background.style.background = "#000000a6"
    background.style.position = "absolute"
    background.style.width = "100%"
    background.style.top = "0"
    background.style.padding = "0"
    background.style.margin = "0"
    background.style.display = "flex"
    background.style.justifyContent = "center"

    popup.style.zIndex = 11
    popup.style.display = "flex"
    popup.style.background = "#f5f5f5"
    popup.style.maxWidth = "1100px"
    popup.style.padding = "5px"
    popup.style.borderRadius = "10px"
    popup.style.margin = "10px"
    popup.style.position = "relative"

    const optionsAtendimentos = Object.keys(atendimentos).reduce((previous, current) => {
        previous += `<option value="${current}">${current}</option>`
        return previous
    }, '')

    popup.innerHTML = `<div id="closePhotoGenerator" style="display: flex; justify-content: center; align-items: center; position: absolute; z-index: 15; width: 40px; height: 40px; border-radius: 100%; background: #111; right: -10px; top: -10px; color: #CCC"><i class="fa fa-times"></i></div>
                <div id="capture" style="position: relative; margin: 0; padding: 0; max-height: 1131.530px">
                    <div id="legendaImagem" style="font-family: &quot;Arial Black&quot;, sans-serif; flex-direction: column; position: absolute; top: 35.5%; width: 100%;justify-content: space-between;">
                        <div id=advogadoAgendamento style="position: absolute; text-align: left; font-size: 40px; padding-left: 70px; height: 57.141px;align-items: center;">DR. DIEGO</div>
                        <div id="dataAgendamento" style="position: absolute; text-align: left; font-size: 40px; padding-left: 70px; height: 57.141px;">15/08/2025</div>
                        <div id="horarioAgendamento" style="position: absolute; text-align: left; font-size: 40px; padding-left: 70px; height: 57.141px;">08:00</div>
                    </div>
                    <img id="image-background" width="800" src="" alt="" srcset="">
                </div>
                <div style="margin: 10px; text-align: center;">
                    <h2>Dados do Agendamento</h2>
                    <fieldset class="form-group">
                        <label for="atendimentos">Local Atendimento:</label>
                        <select class="form-control" name="atendimentos" id="atendimentos">${optionsAtendimentos}</select>
                    </fieldset>
                    <fieldset class="form-group">
                        <label for="dataFormulario">Data do Agendamento:</label>
                        <input class="form-control" id="dataFormulario" type="date">
                    </fieldset>
                    <fieldset class="form-group">
                        <label for="horarioFormulario">Horário do Agendamento:</label>
                        <input class="form-control" id="horarioFormulario" type="time">
                    </fieldset>
                    <fieldset class="form-group">
                        <label for="advogadoFormulario">Advogado:</label>
                        <input class="form-control" type="text" name="advogadoFormulario" id="advogadoFormulario">
                    </fieldset>
                    <button id="gerarImagemBTN" class="btn fdt-btn-oliva">Salvar Imagem</button>
                    <button id="copiarImagemBTN" class="btn fdt-btn-azul">Copiar Imagem</button>
                </div>
                <div id="resultado"></div>`

    const legendaImagem = document.querySelector("#legendaImagem")
    const imageBackground = document.querySelector("#image-background")

    const atendimentosSelect = document.querySelector("#atendimentos")
    const horarioFormulario = document.querySelector("#horarioFormulario")
    const dataFormulario = document.querySelector("#dataFormulario")
    const advogadoFormulario = document.querySelector("#advogadoFormulario")
    
    const agendamento = document.querySelector("#agendamento")
    const dataAgendamento = document.querySelector("#dataAgendamento")
    const horarioAgendamento = document.querySelector("#horarioAgendamento")
    const advogadoAgendamento = document.querySelector("#advogadoAgendamento")

    const legendaImagemObject = { horarioAgendamento, dataAgendamento, advogadoAgendamento }

    const closePhotoGenerator = document.querySelector("#closePhotoGenerator")

    closePhotoGenerator.addEventListener("click", () => {
        background.remove()
        showScrollBar()
    })

    movePopupPhotoGenerator(background)

    return { legendaImagem, imageBackground, atendimentosSelect, horarioAgendamento, dataAgendamento, advogadoAgendamento, agendamento, advogadoFormulario, dataFormulario, horarioFormulario, legendaImagemObject }
}

const changeViewGenerator = (advogadoFormulario, dataFormulario, horarioFormulario, local) => {
    dataFormulario.disabled = !atendimentos[local].hasFollowUp || !atendimentos[local].fields.includes(fields.dataAgendamento)
    horarioFormulario.disabled = !atendimentos[local].hasFollowUp || !atendimentos[local].fields.includes(fields.horarioAgendamento)
    advogadoFormulario.disabled = !atendimentos[local].hasFollowUp || !atendimentos[local].fields.includes(fields.advogadoAgendamento)
}

const setAgendamentoImage = (horarioAgendamento, horarioFormulario, dataAgendamento, dataFormulario, atendimentosSelect) => {
    const [ ano, mes, dia ] = dataFormulario.value.split("-")
    const date = new Date(ano, mes - 1, dia)
    const horario = horarioFormulario.value
    
    horarioAgendamento.innerHTML = horario
    dataAgendamento.innerHTML = cutString(atendimentosSelect, date)
}

const setAdvogadoImage = (advogadoAgendamento, advogadoFormulario) => {
    advogadoAgendamento.innerHTML = advogadoFormulario.value
    if(advogadoFormulario.value.length > 10) {
        advogadoAgendamento.style.fontSize = "30px"
    } else {
        advogadoAgendamento.style.fontSize = "40px"
    }
}

const setImageBackground = (atendimentosSelect, imageBackground) => {
    const local = atendimentosSelect.value
    
    const imageUrl = chrome.runtime.getURL(`atendimentos/images/${local}.jpg`)
    
    const testImage = new Image()

    testImage.onload = () => {
        imageBackground.src = imageUrl
    }

    testImage.onerror = () => {
        removeListBackgroundPhotoGen()
        alert("Imagem não cadastrada para esse tipo de atendimento.")
    }

    testImage.src = imageUrl
}

const setViewLegendDiv = (legendaImagem, local, legendaImagemObject) => {
    const fieldsList = [fields.advogadoAgendamento, fields.dataAgendamento, fields.horarioAgendamento]
    
    if(atendimentos[local]) {
        fieldsList.forEach(field => {
            if(atendimentos[local].fields.includes(field))
                document.querySelector(`#${field}`).style.display = "flex"
            else
                document.querySelector(`#${field}`).style.display = "none"
        })

        if(!atendimentos[local]) {
            legendaImagem.style.display = "none"
            
            return
        }

        legendaImagem.style.display = "flex"

        legendaImagem.style.color = atendimentos[local]?.color
        legendaImagem.style.height = atendimentos[local]?.height

        legendaImagemObject.dataAgendamento.style.top = atendimentos[local]?.items.data.top
        legendaImagemObject.dataAgendamento.style.left = atendimentos[local]?.items.data.left
        
        legendaImagemObject.horarioAgendamento.style.top = atendimentos[local]?.items.horario.top
        legendaImagemObject.horarioAgendamento.style.left = atendimentos[local]?.items.horario.left

        legendaImagemObject.advogadoAgendamento.style.top = atendimentos[local]?.items.advogado.top
        legendaImagemObject.advogadoAgendamento.style.left = atendimentos[local]?.items.advogado.left
    }
    console.log(local)
    legendaImagem.style.display = atendimentos[local]?.hasFollowUp ? "flex" : "none"
}

const changeImage = (local, atendimentosSelect, imageBackground, legendaImagem, advogadoFormulario, dataFormulario, horarioFormulario, legendaImagemObject) => {
    setViewLegendDiv(legendaImagem, local, legendaImagemObject)
    setImageBackground(atendimentosSelect, imageBackground)
    changeViewGenerator(advogadoFormulario, dataFormulario, horarioFormulario, local)
}

async function gerarBlobDaImagem() {
    const target = document.getElementById('capture')

    if(!target) {
        return false
    }
    
    const canvas = await html2canvas(target, {
        useCORS: true,
        allowTaint: false,
    })
    
    return new Promise((resolve, reject) => {
        canvas.toBlob(blob => {
          if (blob) {
            resolve(blob)
          } else {
            reject(new Error("Erro ao gerar blob da imagem"))
          }
        }, "image/jpg")
    })
}

async function copiarImagem(message = null, sendResponse = null) {
    const blob = await gerarBlobDaImagem()

    if(message) {
        if (!blob) {
            sendResponse({ error: "Elemento #capture não encontrado. Janela da imagem do agendamento deve estar visível para copiá-la." })

            return true
        }

        const url = URL.createObjectURL(blob)
        sendResponse({ image: url })

        return true
    }
    

    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
        alert("Navegador sem suporte ou conexão insegura (https requerido). Use a função de copiar via Pop-up da extensão.")
        return
    }

    const item = new ClipboardItem({ [blob.type]: blob })
    await navigator.clipboard.write([item])
    alert("Imagem copiada com sucesso!")
}

function gerarImagem(nome = "agendamento") {
    const elemento = document.getElementById('capture')
    html2canvas(elemento, {
        useCORS: true,
        allowTaint: false,
    }).then((canvas) => {
        const imagem = canvas.toDataURL("image/jpg")
        const link = document.createElement("a")
        link.href = imagem
        link.download = `${nome}.jpg`

        link.click()

        document.getElementById('resultado').innerHTML = ""
    })
}


function ajusteFontSize(advogadoFormulario, advogadoAgendamento, atendimentosSelect, dataAgendamento, horarioAgendamento) {
if(advogadoFormulario.value.length > 10) {
        advogadoAgendamento.style.fontSize = "30px"
    } else {
        advogadoAgendamento.style.fontSize = "40px"
    }
    
    if (atendimentosSelect.value ===  "VIRTUAL - SE" || atendimentosSelect.value ===  "VIRTUAL - BSB") {
        horarioAgendamento.style.fontSize = "30px"
        dataAgendamento.style.fontSize = "30px"
    }
    else {
        horarioAgendamento.style.fontSize = "40px"
        dataAgendamento.style.fontSize = "40px"
    }
}

const setListenersPhotoGenerator = (horarioAgendamento, dataAgendamento, advogadoAgendamento, atendimentosSelect, imageBackground, advogadoFormulario, legendaImagem, agendamento, dataFormulario, horarioFormulario, legendaImagemObject) => {
    horarioFormulario.addEventListener("input", () => setAgendamentoImage(horarioAgendamento, horarioFormulario, dataAgendamento, dataFormulario, atendimentosSelect))
    dataFormulario.addEventListener("input", () => setAgendamentoImage(horarioAgendamento, horarioFormulario, dataAgendamento, dataFormulario, atendimentosSelect))
    advogadoFormulario.addEventListener("input", event => { event.target.value = event.target.value.toUpperCase(); setAdvogadoImage(advogadoAgendamento, advogadoFormulario) })
    atendimentosSelect.addEventListener("input", () => {
        const local = atendimentosSelect.value
        setAgendamentoImage(horarioAgendamento, horarioFormulario, dataAgendamento, dataFormulario, atendimentosSelect)
        changeImage(local, atendimentosSelect, imageBackground, legendaImagem, advogadoFormulario, dataFormulario, horarioFormulario, legendaImagemObject)
        ajusteFontSize(advogadoFormulario, advogadoAgendamento, atendimentosSelect, dataAgendamento, horarioAgendamento)
    })
}

function hiddeScrollBar() {
    document.querySelector("body").style.overflowY = "hidden"
}

function showScrollBar() {
    document.querySelector("body").style.overflowY = "auto"
}

function cutString(atendimentosSelect, date) {
    return (atendimentosSelect.value === "VIRTUAL - SE" || atendimentosSelect.value === "VIRTUAL - BSB") ?  date.toLocaleDateString().substring(0, 5) : date.toLocaleDateString()
}

function initDataImageDefaut(
    local = "AASM",
    horario = "09:00",
    data = (new Date()).toISOString().split("T")[0],
    tiposAtendimento = "ATENDIMENTO DR. DIEGO",
    nome = "Agendamento" + " " + local,
    date = new Date()
) {
    const { legendaImagem, imageBackground, atendimentosSelect, horarioAgendamento, dataAgendamento, advogadoAgendamento, agendamento, advogadoFormulario, dataFormulario, horarioFormulario, legendaImagemObject } = createPopupPhotoGenerator()
    hiddeScrollBar()
    atendimentosSelect.value = local
    horarioFormulario.value = horario
    dataFormulario.value = data
    advogadoFormulario.value = tiposAtendimentos[tiposAtendimento].advogado
    horarioAgendamento.innerHTML = horario
    dataAgendamento.innerHTML = cutString(atendimentosSelect, date)
    advogadoAgendamento.innerHTML = tiposAtendimentos[tiposAtendimento].natureza

    ajusteFontSize(advogadoFormulario, advogadoAgendamento, atendimentosSelect, dataAgendamento, horarioAgendamento)
    changeImage(local, atendimentosSelect, imageBackground, legendaImagem, advogadoFormulario, dataFormulario, horarioFormulario, legendaImagemObject)
    setAdvogadoImage(advogadoAgendamento, advogadoFormulario)
    setListenersPhotoGenerator(horarioAgendamento, dataAgendamento, advogadoAgendamento, atendimentosSelect, imageBackground, advogadoFormulario, legendaImagem, agendamento, dataFormulario, horarioFormulario, legendaImagemObject)

    const gerarImagemBTN = document.querySelector("#gerarImagemBTN")
    const copiarImagemBTN = document.querySelector("#copiarImagemBTN")

    gerarImagemBTN.addEventListener("click", () => gerarImagem(nome))

    copiarImagemBTN.addEventListener('click', async () => copiarImagem())
}

function createButtonPhotoGeneratorfollowUpListMenu(followUpListMenu) {
    const ulFollowUp = followUpListMenu.querySelector("ul.fdt_ml-menu-dropdown")
    const li = document.createElement("li")
    const a = document.createElement("a")
    li.append(a)
    ulFollowUp.append(li)

    a.innerHTML = '<i class="fa fa-image"></i>Imagem Agendamento'

    a.addEventListener("click", event => {
        event.preventDefault()

        initDataImageDefaut()
    })
}

function createButtonPhotoGenerator(isFollowUpURL = null) {

    if(!state.functions.abaFollowUps.photoGenerator) {
        return
    }

    const followUpListMenu = Array.from(document.querySelectorAll("body > section > aside > nav > ul > li.fdt_ml-menu-item")).find(element => element.innerHTML.includes("Follow-ups"))

    if(!followUpListMenu) {
        return
    }

    createButtonPhotoGeneratorfollowUpListMenu(followUpListMenu)

    if (!isFollowUpURL) {
        return
    }

    const getDataHorario = (element) => {
        const [data, hora] = element.innerText.split("\n")[0].trim().split(" às ")
        const [dia, mes, ano] = data.split("/")
        const dataFormatada = `${ano}-${mes}-${dia}`
        const date = new Date(ano, mes - 1, dia)

        if (hora) {
            const bloco = hora.split(":")[0] + ":00"
            return [dataFormatada, bloco, date]
        }

        return [dataFormatada, "00:00", date]
    }

    const followUpsList = document.querySelectorAll("body > section > section > div.fdt-espaco > div > div.fdt-pg-conteudo > div.table-responsive > table > tbody > tr")

    followUpsList.forEach(element => {
        if (element.innerText !== "Nenhum registro até o momento.") {
            const container = element.querySelector("td.fdt-acao > div > div")
            const button = document.createElement("a")
    
            const nome = element.querySelector("td:nth-child(4)").innerText.split("\n")[0]
    
            const tipoAtendimento = element.querySelector("td:nth-child(6) > span").textContent.trim()
    
            const dataHorarioElement = element.querySelector("td:nth-child(7)")
    
            const [data, horario, date] = getDataHorario(dataHorarioElement)
    
            const local = tiposAtendimentos[tipoAtendimento]?.local
            
            container.append(button)
            container.style.width = "290px"
            button.classList.add("fdt-icon")
            button.dataset.toggle = "tooltip"
            button.dataset.placement = "top"
            button.dataset.originalTitle = "Photo Generator"
            button.innerHTML = '<i class="fa fa-image fa-verde"></i>'
            button.onclick = () => initDataImageDefaut(local, horario, data, tipoAtendimento, nome, date)
        }
    })
}