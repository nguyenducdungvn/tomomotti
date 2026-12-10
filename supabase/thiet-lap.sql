-- Tò Mò Một Tí · cơ sở dữ liệu cho bộ đếm truy cập (assets/dem.js)
-- Chạy một lần trong Supabase → SQL Editor → New query → dán toàn bộ → Run.
-- "Đang online" và "đang xem trang này" dùng Realtime Presence, không cần bảng.

create table if not exists public.luot_xem (
  duong_dan text primary key,          -- '__tong__' là tổng toàn trang; còn lại là đường dẫn, vd '/bai/muoi-iot.html'
  so_luot   bigint not null default 0,
  cap_nhat  timestamptz not null default now()
);

-- Khoá bảng: trình duyệt không đọc/ghi trực tiếp được, chỉ gọi qua hai hàm bên dưới.
alter table public.luot_xem enable row level security;

create or replace function public.tang_luot_xem(p_duong_dan text, p_phien_moi boolean default false)
returns table (tong bigint, trang bigint)
language plpgsql security definer set search_path = public as $$
declare v text := lower(left(coalesce(p_duong_dan, '/'), 200));
begin
  if v !~ '^/[a-z0-9/._-]*$' then v := '/khac'; end if;
  if p_phien_moi then
    insert into luot_xem (duong_dan, so_luot) values ('__tong__', 1)
    on conflict (duong_dan) do update set so_luot = luot_xem.so_luot + 1, cap_nhat = now();
  end if;
  insert into luot_xem (duong_dan, so_luot) values (v, 1)
  on conflict (duong_dan) do update set so_luot = luot_xem.so_luot + 1, cap_nhat = now();
  return query select
    coalesce((select so_luot from luot_xem where duong_dan = '__tong__'), 0),
    coalesce((select so_luot from luot_xem where duong_dan = v), 0);
end $$;

create or replace function public.xem_luot_xem(p_duong_dan text)
returns table (tong bigint, trang bigint)
language sql stable security definer set search_path = public as $$
  select coalesce((select so_luot from luot_xem where duong_dan = '__tong__'), 0),
         coalesce((select so_luot from luot_xem where duong_dan = lower(left(p_duong_dan, 200))), 0);
$$;

revoke all on function public.tang_luot_xem(text, boolean) from public;
revoke all on function public.xem_luot_xem(text) from public;
grant execute on function public.tang_luot_xem(text, boolean) to anon, authenticated;
grant execute on function public.xem_luot_xem(text) to anon, authenticated;

-- Xem nhanh trang nào được đọc nhiều nhất (chạy trong SQL Editor khi cần):
-- select duong_dan, so_luot, cap_nhat from luot_xem order by so_luot desc limit 20;
