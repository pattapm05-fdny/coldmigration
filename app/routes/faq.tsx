import { Link } from "react-router";
import { AppShell } from "~/components/layout/app-shell";

const faqs = [
  {
    q: "What is the Travel Approval Request (TAR) system?",
    a: "The TAR system is used to submit and manage travel approval requests. It allows travelers to submit requests, and administrators to review, approve, or deny them.",
  },
  {
    q: "How do I submit a new travel request?",
    a: 'Click "Fill Out a Travel Approval Request" on the home page. Complete all required sections including event information, travel details, lodging, and cost estimates. Once all sections are complete, submit the request for review.',
  },
  {
    q: "How do I check the status of my request?",
    a: 'Use the "User Login" option with your last name and confirmation ID (provided when you first submitted your request).',
  },
  {
    q: "What is a Confirmation ID?",
    a: "A Confirmation ID is a unique code assigned to your travel request when it is first created. You will need this ID along with your last name to access your request later.",
  },
  {
    q: "What information do I need to complete a travel request?",
    a: "You will need: event/destination details, travel dates, transportation mode, lodging information (if overnight), estimated costs, fiscal impact/funding source, and any supporting documents.",
  },
  {
    q: "Can I edit my request after submitting?",
    a: "Once submitted, you cannot edit the request directly. Contact an administrator if changes are needed.",
  },
  {
    q: "Who do I contact for questions?",
    a: 'Use the "Request Info" email feature from within your request to send a question to the travel office. You will receive a response within 24-48 hours.',
  },
];

export default function FaqPage() {
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Frequently Asked Questions
        </h1>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white shadow rounded-lg p-6">
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                {faq.q}
              </h3>
              <p className="text-sm text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link to="/" className="text-sm text-blue-600 hover:text-blue-500">
            Back to Home
          </Link>
        </p>
      </div>
    </AppShell>
  );
}
