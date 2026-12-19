GitHub link: https://github.com/turkertncr/racing_hw
Canlı link: https://racing-hw-frontend.onrender.com (Not: Ücretsiz Render planı nedeniyle ilk istek uzun sürebilir.)

Kurulum:
```sh
1. git clone https://github.com/turkertncr/racing_hw.git racing_hw                               
2. cd racing_hw                                                                                  
3. npm install                                                                                   
4. npm install --prefix backend                                                                  
5. npm install --prefix frontend                                                                 
6. Postgres'te bir veritabanı oluştur ve backend/src/schema.sql'i çalıştır (ör. psql -d racing_db -f backend/src/schema.sql)                                             
7. .env.example dosyasını .env olarak kopyala ve DATABASE_URL ile JWT_SECRET'i doldur            
8. npm run dev 
```
Tech Stack: PostgreSQL, Express.js, React.js