import { useForm } from '@tanstack/react-form'
import { transactionFormSchema } from '../../../lib/schemas/transaction'
import { useAddTransactionMutation } from '../../../hooks/useAddTransactionMutation'

const inputClass =
  'mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'
const labelClass = 'block text-sm font-medium text-foreground'
const errClass = 'mt-1 text-sm text-destructive'

export function TransactionForm() {
  const addMutation = useAddTransactionMutation()

  const form = useForm({
    defaultValues: {
      type: 'expense' as 'income' | 'expense',
      amount: 0,
      category: '',
      date: new Date().toISOString().slice(0, 10),
      note: '',
    },
    onSubmit: async ({ value }) => {
      const parsed = transactionFormSchema.safeParse(value)
      if (!parsed.success) return
      await addMutation.mutateAsync({
        type: parsed.data.type,
        amount: parsed.data.amount,
        category: parsed.data.category,
        date: parsed.data.date,
        note: parsed.data.note,
      })
      form.reset()
    },
  })

  return (
    <form
      className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault()
        void form.handleSubmit()
      }}
    >
      <h2 className="text-lg font-semibold text-primary">Add transaction</h2>

      <form.Field name="type">
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Type
            </label>
            <select
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) =>
                field.handleChange(e.target.value as 'income' | 'expense')
              }
              className={inputClass}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        )}
      </form.Field>

      <form.Field
        name="amount"
        validators={{
          onChange: ({ value }) =>
            value > 0 ? undefined : 'Amount must be greater than zero',
        }}
      >
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Amount
            </label>
            <input
              id={field.name}
              name={field.name}
              type="number"
              step="0.01"
              min="0"
              value={Number.isFinite(field.state.value) ? field.state.value : 0}
              onBlur={field.handleBlur}
              onChange={(e) => {
                const v = e.target.valueAsNumber
                field.handleChange(Number.isFinite(v) ? v : 0)
              }}
              className={inputClass}
            />
            {field.state.meta.errors.length > 0 ? (
              <p className={errClass}>{String(field.state.meta.errors[0])}</p>
            ) : null}
          </div>
        )}
      </form.Field>

      <form.Field
        name="category"
        validators={{
          onChange: ({ value }) =>
            value.trim().length > 0 ? undefined : 'Category is required',
        }}
      >
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Category
            </label>
            <input
              id={field.name}
              name={field.name}
              type="text"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className={inputClass}
            />
            {field.state.meta.errors.length > 0 ? (
              <p className={errClass}>{String(field.state.meta.errors[0])}</p>
            ) : null}
          </div>
        )}
      </form.Field>

      <form.Field
        name="date"
        validators={{
          onChange: ({ value }) =>
            value.length > 0 ? undefined : 'Date is required',
        }}
      >
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Date
            </label>
            <input
              id={field.name}
              name={field.name}
              type="date"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className={inputClass}
            />
            {field.state.meta.errors.length > 0 ? (
              <p className={errClass}>{String(field.state.meta.errors[0])}</p>
            ) : null}
          </div>
        )}
      </form.Field>

      <form.Field name="note">
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Note (optional)
            </label>
            <input
              id={field.name}
              name={field.name}
              type="text"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className={inputClass}
            />
          </div>
        )}
      </form.Field>

      <form.Subscribe
        selector={(s) => [s.canSubmit, s.isSubmitting] as const}
      >
        {([canSubmit, isSubmitting]) => (
          <button
            type="submit"
            disabled={!canSubmit || isSubmitting || addMutation.isPending}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {addMutation.isPending || isSubmitting ? 'Saving…' : 'Add transaction'}
          </button>
        )}
      </form.Subscribe>

      {addMutation.isError ? (
        <p className={errClass}>Could not save. Try again.</p>
      ) : null}
    </form>
  )
}
