import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Tham dự sự kiện có mất phí không?",
    answer:
      "Không. Sự kiện hoàn toàn miễn phí, nhưng bạn cần đăng ký trước để được check-in.",
  },
  {
    question: "Tôi không phải lập trình viên, có tham gia được không?",
    answer:
      "Được. Sự kiện dành cho sinh viên, lập trình viên và bất kỳ ai quan tâm đến Google Cloud và AI.",
  },
  {
    question: "Liên hệ ban tổ chức bằng cách nào?",
    answer: (
      <>
        Gửi email tới{" "}
        <a href="mailto:hello@gdgcloudhanoi.dev">hello@gdgcloudhanoi.dev</a>.
      </>
    ),
  },
]

export default function AccordionDemo() {
  return (
    <Accordion className="text-base">
      {faqs.map(({ question, answer }) => (
        <AccordionItem key={question} value={question}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
