"""Executar na raiz do projeto com Python, Playwright, Chromium e openpyxl."""
from openpyxl import load_workbook
from playwright.sync_api import sync_playwright

url = "https://recortedigital.oabdf.org.br/PublicationDetail/test"
columns = [
    {"Data de disponibilização": "16/12/2026", "Data de publicação": "17/12/2026",
     "UF": "DF", "Diário": "Diário", "Caderno": "TRT"},
    {"Número do Processo": "000123", "Vara": "Vara A", "Título": "Aviso", "Página": "00001"}
]
info = "".join("<div>" + "".join(f'<div><label class="info-content">{v}</label></div>'
                              for v in col.values()) + "</div>" for col in columns)
legacy = f"""<dxbl-menu><ul><li>Home</li></ul></dxbl-menu>
<div id="publication-detail-item"><div id="info">{info}</div>
<div id="extra"><div><span>Texto 1</span></div></div></div>"""
labels = "".join(f"<div><b>{k}:</b> {v}</div>" for col in columns for k, v in reversed(col.items()))


def modern(page, total=36):
    numbers = range(1, 29) if page == 1 else range(29, 37)
    items = "".join(f'<article class="pd-item"><div class="pd-dados">{labels}</div>'
                    f'<div class="pd-texto">Texto {n}</div></article>' for n in numbers)
    return f"""<div class="pd-acoes-todas"></div><div class="pd-lista">{items}</div>
    <div class="pd-rodape">Total de Publicações: {total}
    <nav class="pd-paginas"><span class="pd-pagina-atual">{page}</span>
    <a href="?PageNumber={3-page}">Outra</a></nav></div>"""


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    tab = browser.new_page()
    tab.set_default_timeout(4000)
    tab.route("**/*", lambda route: route.fulfill(content_type="text/html",
              body=modern(2) if "PageNumber=2" in route.request.url else modern(1)))
    tab.goto(url)
    tab.add_script_tag(path="utils/xlsx/sheets.js")
    tab.add_script_tag(path="recorteDigital.js")
    tab.evaluate("observerMutationForExtractRecorte()")
    for html, count in [(None, 36), (modern(2), 36), (legacy, 1)]:
        if html:
            tab.evaluate("html => document.body.innerHTML = html", html)
        tab.evaluate("genTableRecorte()")
        with tab.expect_download() as download:
            tab.locator("#extrato_save").click()
        with download.value.path().open("rb") as file:
            rows = list(load_workbook(file)["Relatório"].values)
        assert len(rows) == count + 1 and len(rows[0]) == 11
        assert [row[-1] for row in rows[1:]] == [f"Texto {n}" for n in range(1, count + 1)]
        assert rows[1][1] == "DF" and rows[1][5:9] == ("TRT", "00001", "000123", "Vara A")
        assert [d.day for d in rows[1][2:4]] == [16, 17]
    errors = []
    def handle(dialog):
        errors.append(dialog.message)
        dialog.dismiss()
    tab.on("dialog", handle)
    tab.evaluate("html => document.body.innerHTML = html", modern(1, 37))
    tab.locator("#extrato_save").click()
    tab.wait_for_function("!document.querySelector('#extrato_save').disabled")
    assert len(errors) == 1 and "36 de 37" in errors[0], errors
    browser.close()
