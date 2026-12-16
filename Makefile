.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara179 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara179 demo

grafico:
	./bin/ara179 grafico assets/grafico.svg

serve:
	./bin/ara179 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara179 grafico /tmp/ara179-grafico-check.svg
	diff assets/grafico.svg /tmp/ara179-grafico-check.svg
	./bin/ara179 demo > /dev/null
	./bin/ara179 escalar exemplo/receita-exemplo.json 8 > /dev/null
	./bin/ara179 converter 2.5 xicara g farinha de trigo > /dev/null

clean:
	rm -rf node_modules dist
