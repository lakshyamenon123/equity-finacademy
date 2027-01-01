import Link from "next/link";

export const MENTOR_MEETING_LABEL = "Book a 1-to-1 meeting with the mentor";

export default function MentorMeetingCta({ className = "btn btn-primary" }) {
  return (
    <Link href="/book-meeting" className={className}>
      {MENTOR_MEETING_LABEL}
    </Link>
  );
}
