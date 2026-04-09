import { useForm } from '@tanstack/react-form'
import { debtFormSchema } from '../../../lib/schemas/debt'
import { useAddDebtMutation } from '../../../hooks/useAddDebtMutation'

const inputClass =
  'mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'
const labelClass = 'block text-sm font-medium text-foreground'
const errClass = 'mt-1 text-sm text-destructive'

export function DebtForm() {
  const addMutation = useAddDebtMutation()

  const form = useForm({
    defaultValues: {
      name: '',
      totalAmount: 0,
      monthlyPayment: 0,
      dueDate: new Date().toISOString().slice(0, 10),
      interestRate: undefined as number | undefined,
    },
    onSubmit: async ({ value }) => {
      const parsed = debtFormSchema.safeParse(value)
      if (!parsed.success) return
      await addMutation.mutateAsync({
        name: parsed.data.name,
        totalAmount: parsed.data.totalAmount,
        monthlyPayment: parsed.data.monthlyPayment,
        dueDate: parsed.data.dueDate,
        interestRate: parsed.data.interestRate,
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
      <h2 className="text-lg font-semibold text-primary">Add debt</h2>

      <form.Field
        name="name"
        validators={{
          onChange: ({ value }) =>
            value.trim().length > 0 ? undefined : 'Name is required',
        }}
      >
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Name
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
        name="totalAmount"
        validators={{
          onChange: ({ value }) =>
            value >= 0 ? undefined : 'Must be zero or more',
        }}
      >
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Total amount
            </label>
            <input
              id={field.name}
              name={field.name}
              type="number"
              step="0.01"
              min="0"
              value={field.state.value}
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
        name="monthlyPayment"
        validators={{
          onChange: ({ value }) =>
            value >= 0 ? undefined : 'Must be zero or more',
        }}
      >
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Monthly payment
            </label>
            <input
              id={field.name}
              name={field.name}
              type="number"
              step="0.01"
              min="0"
              value={field.state.value}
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
        name="dueDate"
        validators={{
          onChange: ({ value }) =>
            value.length > 0 ? undefined : 'Due date is required',
        }}
      >
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Due date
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

      <form.Field name="interestRate">
        {(field) => (
          <div>
            <label className={labelClass} htmlFor={field.name}>
              Interest rate % (optional)
            </label>
            <input
              id={field.name}
              name={field.name}
              type="number"
              step="0.01"
              min="0"
              max="100"
              value={field.state.value ?? ''}
              onBlur={field.handleBlur}
              onChange={(e) => {
                const v = e.target.value
                field.handleChange(v === '' ? undefined : Number(v))
              }}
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
            {addMutation.isPending || isSubmitting ? 'Saving…' : 'Add debt'}
          </button>
        )}
      </form.Subscribe>

      {addMutation.isError ? (
        <p className={errClass}>Could not save. Try again.</p>
      ) : null}
    </form>
  )
}
