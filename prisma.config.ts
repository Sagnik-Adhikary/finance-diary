import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  datasource: {
    url: "postgresql://postgres:Sagnik1243%40@localhost:5432/finance_diary?schema=public",
  },
});