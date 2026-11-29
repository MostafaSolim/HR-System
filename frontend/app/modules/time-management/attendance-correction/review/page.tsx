import { Suspense } from "react";
import ReviewAttendanceCorrectionForm from "./ReviewAttendanceCorrectionForm";

export default function ReviewAttendanceCorrectionPage() {
  return (
    <Suspense fallback={<p>Loading request details...</p>}>
      <ReviewAttendanceCorrectionForm />
    </Suspense>
  );
}
