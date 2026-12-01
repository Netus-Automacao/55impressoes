# Catálogo 55 Personalizados

Next.js 14 + Supabase + Vercel. Rode `supabase/schema.sql` uma vez no SQL Editor do Supabase.

## Recibos e Gestão de vendas
Rode **uma vez** `supabase/migration_recibos_gestao.sql` no SQL Editor (pode rodar de novo sem duplicar nada). Ele cria:
- `receipts`, `receipt_counters`, `receipt_events` — recibos com numeração anual automática (0001/26, 0002/26… reinicia em 0001/27), gerada no banco. Recibo não é excluído, só cancelado; o número cancelado não volta a ser usado.
- Em `orders`: `number` (nº do pedido), `source` (`site`/`manual`), `client_ref` (impede o mesmo envio do carrinho virar dois pedidos), `updated_at`, e `order_events` (histórico de situação e edições).
- `search_logs` e `product_views` — buscas e visualizações do catálogo, anônimas.
- `admins` + função `is_admin()` — pedidos, recibos e relatórios só abrem para quem está nessa lista. As contas que já existem entram automaticamente. **Se criar outra conta de administradora**, adicione no SQL Editor: `insert into admins (user_id) select id from auth.users where email = 'email@exemplo.com';`
- `admin_settings` — dados do rodapé do recibo (não ficam públicos).

O faturamento da Gestão de vendas é a soma dos pedidos não cancelados. O site não registra pagamentos, então esse valor não é o valor recebido.

## Artes para etiqueta escolar
Rode **uma vez** `supabase/migration_etiquetas.sql` no SQL Editor. Ele cria a coluna `section` nas galerias de artes e `name` nas artes.
- Em **Painel → Artes disponíveis**, cada galeria tem o campo **“Aparece na aba”**: *Artes disponíveis* ou *Artes para etiqueta escolar*.
- A aba de etiquetas (`/etiquetas`) é ligada no card **“Aba Artes para etiqueta escolar”** da mesma tela.
- Quando a arte tem nome, ele aparece na legenda e no arquivo baixado no lugar de “Modelo 01”.
