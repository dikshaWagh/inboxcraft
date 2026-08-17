// import QualityScore from "./QualityScore";
// import CopyButton from "./CopyButton";

// interface OutputPanelProps {
//   subject: string;
//   email: string;
// }

// export default function OutputPanel({ subject, email }: OutputPanelProps) {
//   if (!subject) return null;

//   return (
//     <section className="bg-black px-6 py-20">
//       <div className="mx-auto max-w-5xl">
//         <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
//           <h2 className="text-3xl font-bold text-white mb-8">Generated Email</h2>

//           <div className="mb-8">
//             <p className="text-gray-400 text-sm">Subject</p>
//             <h3 className="text-xl text-white mt-2">{subject}</h3>
//           </div>

//           <div className="space-y-4">
//             <QualityScore subject={subject} body={email} />

//             <div className="flex items-center justify-between">
//               <h3 className="font-semibold text-white">Your email</h3>
//               <CopyButton subject={subject} body={email} />
//             </div>

//             <div className="border-t border-white/10 pt-8">
//               <pre className="whitespace-pre-wrap text-gray-300 font-sans">{email}</pre>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import QualityScore from "./QualityScore";
import CopyButton from "./CopyButton";
import GmailDraftButton from "./GmailDraftButton";

interface OutputPanelProps {
  subject: string;
  email: string;
}

export default function OutputPanel({ subject, email }: OutputPanelProps) {
  if (!subject) return null;

  return (
    <section className="bg-black px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
          <h2 className="text-3xl font-bold text-white mb-8">Generated Email</h2>

          <div className="mb-8">
            <p className="text-gray-400 text-sm">Subject</p>
            <h3 className="text-xl text-white mt-2">{subject}</h3>
          </div>

          <div className="space-y-4">
            <QualityScore subject={subject} body={email} />

            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-white">Your email</h3>
              <div className="flex items-center gap-2">
                <CopyButton subject={subject} body={email} />
                <GmailDraftButton subject={subject} body={email} />
              </div>
            </div>

            <div className="border-t border-white/10 pt-8">
              <pre className="whitespace-pre-wrap text-gray-300 font-sans">{email}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}