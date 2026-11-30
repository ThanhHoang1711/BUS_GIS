#!/bin/bash
# psql tới CSDLKG; mật khẩu đọc từ App.local.config (không in ra)
export PGPASSWORD=$(grep -o 'Password=[^;"]*' /d/XeBus_GIS/XeBus_GIS/App.local.config | head -1 | cut -d= -f2)
export PGCLIENTENCODING=UTF8
exec "/c/Program Files/PostgreSQL/17/bin/psql.exe" -w -h localhost -U postgres -d CSDLKG -v ON_ERROR_STOP=1 "$@"
