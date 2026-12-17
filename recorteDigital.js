
function setNameFile() {
    return "RECORTE DIGITAL_DF_GO_BA - DISP 00-00-0000.xlsx"
}

function exportToExcel(data) {
    const nome = setNameFile()
    
    const worksheet = XLSX.utils.json_to_sheet(data)
    // As datas do Recorte não têm horário. Elimina frações geradas pelo fuso no SheetJS.
    for (let row = 2; row <= data.length + 1; row++) {
        for (const column of ["C", "D"]) {
            const cell = worksheet[column + row]
            if (cell?.t === "n") cell.v = Math.round(cell.v)
        }
    }

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Relatório")

    XLSX.writeFile(workbook, nome)
}

function recorteDate(value) {
    const match = value?.match(/(\d{2})\/(\d{2})\/(\d{4})/)
    if (match) {
        const [, day, month, year] = match.map(Number)
        const date = new Date(year, month - 1, day)
        if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day)
            return date
    }
    throw new Error("Data de disponibilização ou publicação inválida.")
}

function addItemsToTable(root = document) {
    const modern = root.querySelectorAll(".pd-lista .pd-item")
    const items = modern.length ? modern : root.querySelectorAll("#publication-detail-item")
    return Array.from(items, item => {
        const fields = new Map()
        if (modern.length) {
            for (const label of item.querySelectorAll(".pd-dados b")) {
                const key = label.textContent.replace(/:\s*$/, "").trim().toLowerCase()
                const value = label.parentElement.cloneNode(true)
                value.querySelector("b").remove()
                fields.set(key, value.textContent.trim())
            }
        }
        const field = (name, column, position) => modern.length ? fields.get(name) :
            item.querySelector(`#info div:nth-child(${column}) > div:nth-child(${position}) > label.info-content`)?.innerText.trim()

        const body = item.querySelector(modern.length ? ".pd-texto" : "#extra div > span")
        // Em documentos sem renderização, innerText ignora as quebras de linha de <br>.
        if (!root.defaultView) body?.querySelectorAll("br").forEach(br => br.replaceWith("\n"))
        const publication = body?.innerText.trim()
        if (!publication) throw new Error("Publicação sem texto. Aguarde o carregamento e tente novamente.")

        // Preservar os cabeçalhos e a ordem da planilha legada.
        return {
            "CÃ“DIGO WEBJUR": "-",
            ESTADO: field("uf", 1, 3),
            "DATA DISP": recorteDate(field("data de disponibilização", 1, 1)),
            "DATA PUBLIC": recorteDate(field("data de publicação", 1, 2)),
            COMENTARIO: "-",
            TRIBUNAL: field("caderno", 1, 5),
            PAGINA: field("página", 2, 4),
            "NRO. PROCESSO": field("número do processo", 2, 1),
            LOCAL: field("vara", 2, 2),
            CIDADE: "-",
            "PUBLICAÃ‡ÃƒO": publication
        }
    })
}

async function collectRecorteRows() {
    const rows = addItemsToTable()
    if (!rows.length) throw new Error("Nenhuma publicação carregada.")
    const totalText = document.querySelector(".pd-rodape")?.textContent.match(/Total de Publicações:\s*([\d.]+)/i)?.[1]
    const total = Number(totalText?.replaceAll(".", ""))
    if (!document.querySelector(".pd-item") || rows.length === total) return rows

    const current = Number(document.querySelector(".pd-pagina-atual")?.textContent || 1)
    const pages = new Map([[current, rows]])
    const pending = new Map()
    function enqueue(root) {
        for (const link of root.querySelectorAll(".pd-paginas a[href]")) {
            const url = new URL(link.getAttribute("href"), location.href)
            const page = Number(url.searchParams.get("PageNumber") || 1)
            if (url.origin === location.origin && url.pathname === location.pathname &&
                Number.isInteger(page) && page > 0 && !pages.has(page))
                pending.set(page, url)
        }
    }
    enqueue(document)
    for (const [page, url] of pending) {
        const response = await fetch(url, { redirect: "error" })
        if (!response.ok) throw new Error("Falha ao carregar a página " + page)
        const root = new DOMParser().parseFromString(await response.text(), "text/html")
        const nextRows = addItemsToTable(root)
        if (Number(root.querySelector(".pd-pagina-atual")?.textContent) !== page || !nextRows.length)
            throw new Error("Não foi possível validar a página " + page)
        pages.set(page, nextRows)
        enqueue(root)
    }
    const result = [...pages.keys()].sort((a, b) => a - b).flatMap(page => pages.get(page))
    if (total && result.length !== total)
        throw new Error(`Carregadas ${result.length} de ${total} publicações. Reabra a seleção e tente novamente.`)
    return result
}

function genTableRecorte() {
    const existing = document.getElementById("buttonExtractReport")
    if (!/^\/PublicationDetail(?:\/|$)/i.test(location.pathname)) {
        existing?.remove()
        return
    }
    if (existing) return
    const actions = document.querySelector(".pd-acoes-todas")
    const menu = actions || Array.from(document.querySelectorAll("dxbl-menu ul"))
        .find(list => list.innerText.includes("Home"))
    if (!menu) return

    const button = document.createElement("button")
    button.type = "button"
    button.id = "extrato_save"
    button.className = actions ? "secondary-button" : "dxbl-btn dxbl-btn-text-none"
    button.textContent = "Salvar extrato"
    button.addEventListener("click", async () => {
        button.disabled = true
        button.textContent = "Gerando extrato…"
        try {
            exportToExcel(await collectRecorteRows())
        } catch (error) {
            alert("Não foi possível gerar o extrato. " + error.message)
        } finally {
            button.textContent = "Salvar extrato"
            button.disabled = false
        }
    })
    const wrapper = document.createElement(actions ? "span" : "li")
    wrapper.id = "buttonExtractReport"
    if (!actions) wrapper.className = "dxbl-menu-list-item dxbl-menu-item-pos-start"
    wrapper.append(button)
    menu.append(wrapper)
}

function observerMutationForExtractRecorte() {
    genTableRecorte()
    new MutationObserver(genTableRecorte).observe(document.body, { childList: true, subtree: true })
}
