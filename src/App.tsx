import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Pre-intermediate';
const TEST_UNIT = '9';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. We would travel more if we didn’t _____ two dogs.'], options: ['had', 'to have', 'have'], correct: 2, explanation: '"Have" is the base verb needed after the past simple negative auxiliary "didn\'t" in a second conditional "if" clause. "Had" is incorrect because the auxiliary "didn\'t" already carries the past tense.' },
        { id: 'g2', text: ['2. When _____ school?'], options: ['did you leave', 'have you left', 'did you left'], correct: 0, explanation: '"Did you leave" is the correct past simple question form for a specific completed action in the past. We cannot use the present perfect ("have you left") with a specific question word like "when".' },
        { id: 'g3', text: ['3. I have always _____ afraid of snakes.'], options: ['be', 'been', 'gone'], correct: 1, explanation: '"Been" is the past participle of "be", which is required for the present perfect tense ("have always been"). "Be" is the base form and cannot follow "have" in this way.' },
        { id: 'g4', text: ['4. If I _____ you, I would buy a bigger TV. That one’s too small.'], options: ['were', 'have been', 'could be'], correct: 0, explanation: 'In the second conditional, we traditionally use "were" for all subjects in the "if" clause to give advice (e.g., "If I were you"). "Have been" is present perfect and does not fit the conditional structure.' },
        { id: 'g5', text: ['5. If I _____ English better, I’d travel around Australia.'], options: ['speak', 'will speak', 'spoke'], correct: 2, explanation: '"Spoke" is the past simple form needed in the "if" clause of an unreal second conditional sentence. "Speak" is present simple and would be used for a real first conditional.' },
        { id: 'g6', text: ['6. How long _____ here?'], options: ['are you work', 'do you work', 'have you worked'], correct: 2, explanation: '"Have you worked" is the present perfect, used correctly here to ask about an action that started in the past and continues to the present. "Do you work" is present simple and does not work with "How long".' },
        { id: 'g7', text: ['7. I’ve been a university student _____.'], options: ['for two years', 'since two years', 'two years ago'], correct: 0, explanation: '"For" is used with a period or duration of time ("two years"). "Since" is only used with a specific starting point in time, like "since 2022".' },
        { id: 'g8', text: ['8. I _____ be so tired if I slept more.'], options: ['won’t', 'wouldn’t', 'didn’t'], correct: 1, explanation: '"Wouldn\'t" is the correct negative modal for the result clause of a second conditional sentence. "Won\'t" would be used for a first conditional.' },
        { id: 'g9', text: ['9. My grandmother, who died in 1985, _____ an interesting life.'], options: ['has had', 'had', 'has'], correct: 1, explanation: '"Had" is the past simple, required because the grandmother has passed away, making her life a finished period in the past. The present perfect ("has had") is only used for the life experiences of living people.' },
        { id: 'g10', text: ['10. We’ve lived here _____ I was a young child.'], options: ['for', 'since', 'when'], correct: 1, explanation: '"Since" is used with a specific starting point in the past ("I was a young child") for an action continuing into the present. "For" is used with a duration.' },
        { id: 'g11', text: ['11. We’ve been in this flat _____ last year.'], options: ['since', 'for', 'in'], correct: 0, explanation: '"Since" correctly marks the specific starting point ("last year") of an action continuing into the present. "For" would require a duration, like "for one year".' },
        { id: 'g12', text: ['12. Your brother’s an actor! How many films _____ he made?'], options: ['did', 'have', 'has'], correct: 2, explanation: '"Has" is the correct auxiliary for the present perfect ("has he made"), used because he is still an actor and his career is ongoing. "Did" would imply his career is completely finished.' },
        { id: 'g13', text: ['13. She _____ in this city since she was ten.'], options: ['lives', 'has lived', 'is living'], correct: 1, explanation: '"Has lived" is the present perfect, used for an action that started in the past and continues now, signaled by "since". "Lives" is present simple and does not pair with "since".' },
        { id: 'g14', text: ['14. _____ you stop working if you were rich?'], options: ['Would', 'Will', 'Do'], correct: 0, explanation: '"Would" is the correct modal for the result clause of an unreal second conditional question. "Will" is used for realistic first conditional questions.' },
        { id: 'g15', text: ['15. How _____ have you known my sister?'], options: ['many time', 'much time', 'long'], correct: 2, explanation: '"How long" is the standard phrase for asking about the duration of an action or state. "How much time" is rarely used this way and sounds unnatural.' },
        { id: 'g16', text: ['16. When _____ your parents meet?'], options: ['have', 'has', 'did'], correct: 2, explanation: '"Did" is the correct past simple auxiliary for asking about a specific, completed event in the past. "Have" forms the present perfect, which cannot be used with "when".' },
        { id: 'g17', text: ['17. A Have you ever climbed a mountain?', 'B Yes, I have. It _____ in 2007.'], options: ['was', 'has been', 'been'], correct: 0, explanation: '"Was" is the past simple, which must be used because a specific past date ("in 2007") is provided. The present perfect cannot be used with specific past time expressions.' },
        { id: 'g18', text: ['18. My mum was a teacher _____ 25 years before retiring.'], options: ['for', 'since', 'during'], correct: 0, explanation: '"For" is used to indicate the duration of a period of time ("25 years"). "Since" indicates a starting point, not a length of time.' },
        { id: 'g19', text: ['19. If we _____ work tomorrow, we’d stay longer at the party.'], options: ['have to', 'didn’t have to', 'don’t have'], correct: 1, explanation: '"Didn\'t have to" is the correct past simple negative form for the "if" clause of an unreal second conditional. "Don\'t have" is present simple.' },
        { id: 'g20', text: ['20. What _____ she do if she lost her job?'], options: ['will', 'would', 'did'], correct: 1, explanation: '"Would" is the correct modal for the result clause of a second conditional sentence. "Will" is for the first conditional.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a Tick (✓) A, B, or C to complete the sentences in the biography.\nb Tick (✓) A, B, or C to complete the sentences with the correct animal.\nc Tick (✓) A, B, or C to complete the sentences about phobias.',
      questions: [
        { id: 'v1', text: ['1. He went to _____ school when he was five.'], options: ['primary', 'secondary', 'university'], correct: 0, explanation: '"Primary" school is the first level of education that children attend starting around age five. "Secondary" school typically starts around age eleven.' },
        { id: 'v2', text: ['2. He _____ secondary school when he was eighteen.'], options: ['left', 'went to', 'retired'], correct: 0, explanation: 'You "leave" secondary school when you finish your compulsory education there. "Retired" is used for finishing a career.' },
        { id: 'v3', text: ['3. He got _____ in a hospital.'], options: ['a job', 'some job', 'to a job'], correct: 0, explanation: '"A job" is the correct phrasing because "job" is a singular countable noun. We do not say "got some job" in standard English.' },
        { id: 'v4', text: ['4. He _____ in love when he was twenty-four.'], options: ['jumped', 'caught', 'fell'], correct: 2, explanation: '"Fell in love" is the correct fixed expression in English. We do not say "jumped" or "caught" in love.' },
        { id: 'v5', text: ['5. He _____ when he was twenty-seven.'], options: ['got married', 'was marry', 'got marry'], correct: 0, explanation: '"Got married" is the correct phrase for the event of marrying someone. "Was marry" and "got marry" are grammatically incorrect.' },
        { id: 'v6', text: ['6. They _____ their first child when he was thirty.'], options: ['got', 'had', 'became'], correct: 1, explanation: 'The standard expression is to "have a child" or "they had their first child". We do not say they "got" a child.' },
        { id: 'v7', text: ['7. He and his wife _____ in 1970.'], options: ['have separated', 'were separate', 'separated'], correct: 2, explanation: '"Separated" is the correct past simple verb meaning they stopped living together. "Were separate" is ungrammatical as a verb phrase.' },
        { id: 'v8', text: ['8. They _____ two years later.'], options: ['divorce', 'got divorced', 'get divorced'], correct: 1, explanation: '"Got divorced" is the correct past simple phrase for legally ending a marriage. "Divorce" is the present tense base verb.' },
        { id: 'v9', text: ['9. He _____ when he was sixty-five.'], options: ['retired', 'dead', 'left'], correct: 0, explanation: '"Retired" means to stop working because of age, which typically happens around sixty-five. "Dead" is an adjective, not a verb.' },
        { id: 'v10', text: ['10. He _____ when he was seventy-eight.'], options: ['leave', 'died', 'retire'], correct: 1, explanation: '"Died" is the correct past simple verb to describe the end of his life. "Leave" and "retire" are in the present tense.' },
        { id: 'v11', text: ['11. _____ have very long necks.'], options: ['Giraffes', 'Lions', 'Bears'], correct: 0, explanation: '"Giraffes" are famously the animals with very long necks. Lions and bears do not have long necks.' },
        { id: 'v12', text: ['12. A _____ is a very dangerous fish.'], options: ['dolphin', 'shark', 'whale'], correct: 1, explanation: 'A "shark" is a dangerous marine fish. Dolphins and whales are marine mammals, not fish.' },
        { id: 'v13', text: ['13. Mickey _____ is a famous Disney character.'], options: ['Cow', 'Kangaroo', 'Mouse'], correct: 2, explanation: '"Mickey Mouse" is the iconic Disney cartoon character. The other options are incorrect.' },
        { id: 'v14', text: ['14. Be careful! There’s a _____ on that flower.'], options: ['butterfly', 'bee', 'chicken'], correct: 1, explanation: 'A "bee" is an insect that lands on flowers and can sting, which explains the warning "Be careful!". A butterfly is harmless, and a chicken does not land on flowers.' },
        { id: 'v15', text: ['15. The _____ is the king of the jungle.'], options: ['horse', 'lion', 'whale'], correct: 1, explanation: 'The "lion" is traditionally known in popular culture and stories as the king of the jungle.' },
        { id: 'v16', text: ['16. My baby son is _____ of the dark.'], options: ['terrible', 'terror', 'terrified'], correct: 2, explanation: '"Terrified" is an adjective meaning very afraid, and it pairs correctly with the preposition "of". "Terror" is a noun, and "terrible" means very bad.' },
        { id: 'v17', text: ['17. Not many people suffer _____ this phobia.'], options: ['of', 'from', 'for'], correct: 1, explanation: 'The verb "suffer" is almost always followed by the preposition "from" when talking about illnesses, conditions, or phobias.' },
        { id: 'v18', text: ['18. My sister has a terrible _____ of heights.'], options: ['afraid', 'scared', 'fear'], correct: 2, explanation: '"Fear" is the correct noun to use in the phrase "has a fear of". "Afraid" and "scared" are adjectives.' },
        { id: 'v19', text: ['19. Some children are _____ of school.'], options: ['frightened', 'frightening', 'frighten'], correct: 0, explanation: '"Frightened" is the adjective describing the internal feeling of the children. "Frightening" would describe the school causing the fear.' },
        { id: 'v20', text: ['20. When the lift stopped, Lisa started to _____.'], options: ['panic', 'anxious', 'dizzy'], correct: 0, explanation: '"Panic" is a verb meaning to suddenly feel uncontrollable fear, fitting after "started to". "Anxious" and "dizzy" are adjectives and would need the verb "feel".' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word is NOT stressed in the sentence? Tick (✓) A, B, or C. (All the unstressed words have the /ə/ vowel sound.)\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word is NOT stressed: I can look at water, but I can’t swim in it.'], options: ['can', 'can’t', 'swim'], correct: 0, explanation: '"Can" is normally unstressed (pronounced /kən/) in affirmative sentences. Negative auxiliaries like "can\'t" and main verbs like "swim" carry the stress.' },
        { id: 'p2', text: ['2. Which word is NOT stressed: We lived there for ten years.'], options: ['years', 'lived', 'for'], correct: 2, explanation: '"For" is a preposition and is typically unstressed in natural speech, reducing to a schwa /fə/. Nouns and main verbs carry the stress.' },
        { id: 'p3', text: ['3. Which word is NOT stressed: Have you seen this film?'], options: ['film', 'have', 'seen'], correct: 1, explanation: '"Have" is an auxiliary verb here and is usually unstressed, reducing to /həv/ or /əv/. Nouns and main verbs are stressed.' },
        { id: 'p4', text: ['4. Which word is NOT stressed: He hasn’t known us for long.'], options: ['hasn’t', 'known', 'us'], correct: 2, explanation: '"Us" is an object pronoun and is normally unstressed, reducing to /əs/. Negative auxiliaries ("hasn\'t") and main verbs are stressed.' },
        { id: 'p5', text: ['5. Which word is NOT stressed: I don’t like mosquitoes and spiders.'], options: ['don’t', 'like', 'and'], correct: 2, explanation: '"And" is a conjunction and is almost always unstressed in natural speech, reducing to /ənd/ or /ən/.' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['<b>PHO</b>|bi|a', 'pho|<b>BI</b>|a', 'pho|bi|<b>A</b>'], correct: 0, explanation: 'The stress in "phobia" falls on the first syllable, PHO-bi-a. Options B and C place the stress incorrectly.' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>TER</b>|ri|fied', 'ter|<b>RI</b>|fied', 'ter|ri|<b>FIED</b>'], correct: 0, explanation: 'The word "terrified" is stressed on the first syllable, TER-ri-fied. The other options place the stress on the wrong syllables.' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>MOS</b>|qui|to', 'mos|<b>QUI</b>|to', 'mos|qui|<b>TO</b>'], correct: 1, explanation: 'The stress in "mosquito" falls on the second syllable, mos-QUI-to. Putting the stress on the first or last syllable is incorrect.' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>AL</b>|ler|gic', 'al|<b>LER</b>|gic', 'al|ler|<b>GIC</b>'], correct: 1, explanation: 'The stress in "allergic" falls on the second syllable, al-LER-gic. Words ending in "-ic" usually have the stress on the syllable right before the suffix.' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>AG</b>|gres|sive', 'ag|<b>GRES</b>|sive', 'ag|gres|<b>SIVE</b>'], correct: 1, explanation: 'The word "aggressive" is stressed on the second syllable, ag-GRES-sive. Stressing the prefix "ag-" or the suffix "-sive" is wrong.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}