import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { InputOTP } from "@/components/ui/input-otp"

export default function InputOTPDemo() {
  return (
    <Field className="w-auto">
      <FieldLabel>Mã xác thực</FieldLabel>
      <InputOTP maxLength={6} />
      <FieldDescription>Nhập 6 số trong email.</FieldDescription>
    </Field>
  )
}
