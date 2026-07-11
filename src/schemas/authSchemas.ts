import { z } from "zod";

export const registerSchema = z.object({
    email: z.email("Email inválido"),
    password: z.string().min(6, "A senha precisa ter no mínimo 6 caracteres."),
    name: z.string().optional(),
})

export const loginSchema = z.object({
  email: z.email("Email inválido"),
  password: z.string().min(1, "Senha é obrigatória"),
});