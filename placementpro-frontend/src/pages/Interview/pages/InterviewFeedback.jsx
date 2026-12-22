// import { useLocation, useNavigate } from "react-router";

// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// import { CheckCircle, ArrowLeft, Brain, TrendingUp } from "lucide-react";

// const InterviewFeedback = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const feedback = location.state?.feedback;

//   if (!feedback) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <p>No feedback available</p>
//       </div>
//     );
//   }

//   const scoreColor =
//     feedback.overallScore >= 8
//       ? "text-green-500"
//       : feedback.overallScore >= 6
//         ? "text-yellow-500"
//         : "text-red-500";

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6">
//       <div className="max-w-4xl mx-auto space-y-8">
//         {/* HEADER */}

//         <div className="flex items-center justify-between">
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
//             Interview Feedback
//           </h1>

//           <Button
//             variant="outline"
//             onClick={() => navigate("/interview")}
//             className="gap-2"
//           >
//             <ArrowLeft size={16} />
//             Back to Reports
//           </Button>
//         </div>

//         {/* SCORE CARD */}

//         <Card className="border-2 shadow-lg">
//           <CardHeader className="bg-green-50 dark:bg-green-950/30 border-b">
//             <CardTitle className="flex items-center gap-2">
//               <CheckCircle className="text-green-600" />
//               Overall Performance
//             </CardTitle>
//           </CardHeader>

//           <CardContent className="pt-6 text-center">
//             <h2 className={`text-5xl font-bold ${scoreColor}`}>
//               {feedback.overallScore}/10
//             </h2>

//             <p className="text-muted-foreground mt-2">AI Evaluation Score</p>
//           </CardContent>
//         </Card>

//         {/* STRENGTHS */}

//         <Card className="border-2 shadow-lg">
//           <CardHeader className="bg-green-50 dark:bg-green-950/30 border-b">
//             <CardTitle className="flex items-center gap-2">
//               <TrendingUp className="text-green-600" />
//               Strengths
//             </CardTitle>
//           </CardHeader>

//           <CardContent className="pt-6">
//             <ul className="space-y-2">
//               {feedback.strengths?.map((s, i) => (
//                 <li key={i} className="flex gap-2">
//                   <span className="text-green-600 font-bold">✓</span>
//                   {s}
//                 </li>
//               ))}
//             </ul>
//           </CardContent>
//         </Card>

//         {/* WEAKNESSES */}

//         <Card className="border-2 shadow-lg">
//           <CardHeader className="bg-red-50 dark:bg-red-950/30 border-b">
//             <CardTitle className="flex items-center gap-2">
//               <Brain className="text-red-500" />
//               Areas to Improve
//             </CardTitle>
//           </CardHeader>

//           <CardContent className="pt-6">
//             <ul className="space-y-2">
//               {feedback.weaknesses?.map((w, i) => (
//                 <li key={i} className="flex gap-2">
//                   <span className="text-red-500 font-bold">•</span>
//                   {w}
//                 </li>
//               ))}
//             </ul>
//           </CardContent>
//         </Card>

//         {/* SUGGESTIONS */}

//         <Card className="border-2 shadow-lg">
//           <CardHeader className="bg-blue-50 dark:bg-blue-950/30 border-b">
//             <CardTitle>Suggestions for Improvement</CardTitle>
//           </CardHeader>

//           <CardContent className="pt-6">
//             <ul className="space-y-2">
//               {feedback.suggestions?.map((s, i) => (
//                 <li key={i} className="flex gap-2">
//                   <span className="text-blue-500 font-bold">→</span>
//                   {s}
//                 </li>
//               ))}
//             </ul>
//           </CardContent>
//         </Card>

//         <Card className="border-2 shadow-lg">
//           <CardHeader className="bg-blue-50 dark:bg-blue-950/30 border-b">
//             <CardTitle>💡 Interview Tip</CardTitle>
//           </CardHeader>
//           <CardContent className="pt-6">
//             <p className="text-sm text-blue-700 dark:text-blue-300 mb-1">
//               Use the STAR method while answering behavioral questions:
//             </p>
//             <ul className="space-y-2">
//               <li className="flex gap-2">
//                 <span className="text-blue-500 font-bold">→</span>
//                 <b>S</b>ituation – Describe the context
//               </li>
//               <li className="flex gap-2">
//                 <span className="text-blue-500 font-bold">→</span>
//                 <b>T</b>ask – Explain your responsibility
//               </li>
//               <li className="flex gap-2">
//                 <span className="text-blue-500 font-bold">→</span>
//                 <b>A</b>ction – What actions you took
//               </li>
//               <li className="flex gap-2">
//                 <span className="text-blue-500 font-bold">→</span>
//                 <b>R</b>esult – What was the outcome
//               </li>
//             </ul>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default InterviewFeedback;

import { useLocation, useNavigate } from "react-router";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  CheckCircle,
  ArrowLeft,
  Brain,
  TrendingUp,
  MessageSquare,
  Code2,
  Trophy,
} from "lucide-react";

const InterviewFeedback = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const feedback = location.state?.feedback;

  if (!feedback) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>No feedback available</p>
      </div>
    );
  }

  const summary = feedback.summary;

  const scoreColor =
    summary.overallScore >= 8
      ? "text-green-600"
      : summary.overallScore >= 6
        ? "text-yellow-500"
        : "text-red-500";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* ================= HEADER ================= */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Interview Feedback
            </h1>

            <p className="text-muted-foreground mt-2">
              AI Generated Interview Performance Report
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => navigate("/interview")}
            className="gap-2"
          >
            <ArrowLeft size={16} />
            Back to Reports
          </Button>
        </div>

        {/* ================= SCORE CARDS ================= */}

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-2 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="text-yellow-500" />
                Overall Score
              </CardTitle>
            </CardHeader>

            <CardContent className="text-center">
              <h2 className={`text-5xl font-bold ${scoreColor}`}>
                {summary.overallScore}/10
              </h2>

              <p className="text-muted-foreground mt-2">
                Overall Interview Performance
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="text-blue-600" />
                Technical
              </CardTitle>
            </CardHeader>

            <CardContent className="text-center">
              <h2 className="text-5xl font-bold text-blue-600">
                {summary.technicalScore}/10
              </h2>

              <p className="text-muted-foreground mt-2">Technical Knowledge</p>
            </CardContent>
          </Card>

          <Card className="border-2 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="text-purple-600" />
                Communication
              </CardTitle>
            </CardHeader>

            <CardContent className="text-center">
              <h2 className="text-5xl font-bold text-purple-600">
                {summary.communicationScore}/10
              </h2>

              <p className="text-muted-foreground mt-2">Communication Skills</p>
            </CardContent>
          </Card>
        </div>

        {/* ================= Strengths & Weaknesses ================= */}

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="border-2 shadow-lg">
            <CardHeader className="bg-green-50 dark:bg-green-950/30">
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="text-green-600" />
                Strengths
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-6">
              <ul className="space-y-3">
                {summary.strengths.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-green-600 mt-1" size={18} />

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 shadow-lg">
            <CardHeader className="bg-red-50 dark:bg-red-950/30">
              <CardTitle className="flex items-center gap-2">
                <Brain className="text-red-500" />
                Areas to Improve
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-6">
              <ul className="space-y-3">
                {summary.weaknesses.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-lg">•</span>

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* ================= Suggestions ================= */}

        <Card className="border-2 shadow-lg">
          <CardHeader className="bg-blue-50 dark:bg-blue-950/30">
            <CardTitle>Suggestions for Improvement</CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <ul className="space-y-3">
              {summary.suggestions.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-blue-600 font-bold">→</span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* ================= STAR TIP ================= */}

        <Card className="border-2 shadow-lg">
          <CardHeader className="bg-indigo-50 dark:bg-indigo-950/30">
            <CardTitle>STAR Method Reminder</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              For behavioral interviews always answer using STAR.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <Badge variant="secondary">Situation — Explain the context</Badge>

              <Badge variant="secondary">
                Task — Describe your responsibility
              </Badge>

              <Badge variant="secondary">Action — Explain what you did</Badge>

              <Badge variant="secondary">
                Result — Share the final outcome
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* ================= QUESTION REVIEW STARTS HERE ================= */}
        <h2 className="text-3xl font-bold">Question by Question Review</h2>

        <Accordion type="single" collapsible className="space-y-4">
          {feedback.questions?.map((item, index) => (
            <AccordionItem
              key={index}
              value={`question-${index}`}
              className="border rounded-xl bg-background shadow-sm"
            >
              <AccordionTrigger className="px-6 hover:no-underline">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full pr-4">
                  <div className="text-left">
                    <h3 className="font-semibold text-lg">
                      Question {index + 1}
                    </h3>

                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {item.question}
                    </p>
                  </div>

                  <Badge
                    className={`mt-3 md:mt-0
              ${
                item.analysis.score >= 8
                  ? "bg-green-600"
                  : item.analysis.score >= 6
                    ? "bg-yellow-500"
                    : "bg-red-600"
              }
            `}
                  >
                    {item.analysis.score}/10
                  </Badge>
                </div>
              </AccordionTrigger>

              <AccordionContent>
                <div className="space-y-6 p-6">
                  {/* Your Answer */}

                  <Card>
                    <CardHeader>
                      <CardTitle>Your Answer</CardTitle>
                    </CardHeader>

                    <CardContent>
                      <div className="rounded-lg bg-muted p-4 whitespace-pre-wrap">
                        {item.userAnswer}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Model Answer */}

                  <Card>
                    <CardHeader className="bg-green-50 dark:bg-green-950/30">
                      <CardTitle className="text-green-700 dark:text-green-300">
                        Model Answer
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="pt-6">
                      <div className="whitespace-pre-wrap leading-7">
                        {item.analysis.modelAnswer}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Mistakes */}

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-red-600">Mistakes</CardTitle>
                    </CardHeader>

                    <CardContent>
                      <ul className="space-y-3">
                        {item.analysis.mistakes.map((mistake, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="text-red-500">❌</span>

                            <span>{mistake}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Missing Concepts */}

                  <Card>
                    <CardHeader>
                      <CardTitle>Missing Concepts</CardTitle>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {item.analysis.missingConcepts.map((concept, i) => (
                          <Badge key={i} variant="secondary">
                            {concept}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Keywords Missed */}

                  <Card>
                    <CardHeader>
                      <CardTitle>Keywords Missed</CardTitle>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {item.analysis.keywordsMissed.map((keyword, i) => (
                          <Badge key={i} variant="outline">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Interview Tips */}

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-blue-600">
                        Interview Tips
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <ul className="space-y-3">
                        {item.analysis.interviewerTips.map((tip, i) => (
                          <li key={i} className="flex gap-3">
                            <span>💡</span>

                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Improvement Suggestions */}

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-green-600">
                        Improvement Suggestions
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <ul className="space-y-3">
                        {item.analysis.improvementSuggestions.map((tip, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="text-green-600">✓</span>

                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default InterviewFeedback;
