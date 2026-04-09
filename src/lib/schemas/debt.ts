import { z } from 'zod'

export const debtFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  totalAmount: z.coerce.number().min(0, 'Must be zero or more'),
  monthlyPayment: z.coerce.number().min(0, 'Must be zero or more'),
  dueDate: z.string().min(1, 'Due date is required'),
  interestRate: z.number().min(0).max(100).optional(),
})

export type DebtFormValues = z.infer<typeof debtFormSchema>
