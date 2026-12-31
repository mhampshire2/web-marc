// Content for the service landing pages (English and Spanish)
const PRICE_EN = ['Individual therapy', '€70', 'Sessions last 45 to 50 minutes.'];
const PRICE_ES = ['Terapia individual', '70 €', 'Las sesiones duran de 45 a 50 minutos.'];
const PROCESS_ES = {
  h: 'Cómo es el proceso',
  p: [
    'Trabajo con un proceso de exploración, no con parches ni soluciones rápidas. <strong>Las sesiones 1 a 3</strong> son de exploración: hablamos de lo que te trae, de tu historia y de cómo lo vives, sin prisa por resolver nada.',
    '<strong>En la sesión 4</strong> empieza el proceso: fijamos objetivos y un plan, que orientan el trabajo sin agotarlo. Suele ser un trabajo de duración media o larga, aunque también atiendo crisis puntuales.'
  ]
};
const PROCESS_EN = {
  h: 'What the process looks like',
  p: [
    "I work through a process of exploration, not patches or quick fixes. <strong>Sessions 1 to 3</strong> are exploratory: we look at what brings you, your history and how you experience it, with no rush to solve anything.",
    "<strong>In session 4</strong> the process begins: we set goals and a plan, which guide the work without exhausting it. It's usually medium to long-term work, though I also see people for an acute crisis."
  ]
};
const WHERE_ES = 'En mi consulta de Carrer de la Diputació 153 y en Clínica ART (Carrer de la Diputació 176), ambas en el Eixample, o por videollamada desde cualquier lugar de España.';
const WHERE_EN = 'At my practice on Carrer de la Diputació 153 and at Clínica ART (Carrer de la Diputació 176), both in the Eixample, or by video call from anywhere in Spain.';
const CRISIS_EN = "If you're in crisis or worried about your safety, call 112 (emergencies) or 024 (Spain's suicide prevention line, free and available 24 hours).";
const CRISIS_ES = 'Si estás en crisis o te preocupa tu seguridad, llama al 112 (emergencias) o al 024 (línea de atención a la conducta suicida, gratuita y disponible las 24 horas).';

const CORE = [
  {
    lang: 'en',
    file: 'anxiety-therapy-in-english.html',
    alt: { es: 'psicologo-ansiedad-barcelona.html' },
    title: 'Anxiety Therapy in English in Barcelona & Online | Marc Hampshire',
    desc: 'Therapy for anxiety, stress and panic attacks in English with a native-speaking psychologist in Barcelona or online across Spain. Free 15-minute call.',
    crumb: 'Anxiety therapy in English',
    h1: 'Anxiety therapy in English in Barcelona',
    lead: 'Therapy for anxiety, stress and panic attacks with a licensed psychologist who is a native English speaker. In person in the Eixample or online from anywhere in Spain.',
    sections: [
      {
        h: 'What anxiety can look like',
        list: [
          ['Constant worry', 'Thoughts that keep circling and are hard to switch off, especially at night.'],
          ['Panic attacks', 'Sudden episodes of a racing heart, shortness of breath or the fear of losing control.'],
          ['Physical tension', 'Tight chest or shoulders, stomach problems, headaches or exhaustion.'],
          ['Avoidance', 'Turning down plans, putting off calls or avoiding situations that feel overwhelming.'],
          ['Work stress and burnout', 'Feeling you never get on top of things and can no longer rest properly.'],
          ['Anxiety abroad', 'Living far from your usual support network, dealing with bureaucracy or working in a second language can make everything feel heavier.']
        ]
      },
      {
        h: 'How we work',
        p: [
          'In the first sessions we look at when the anxiety started, what triggers it and what keeps it going.',
          "I work from Gestalt psychotherapy and relational psychoanalysis. Rather than trying to switch anxiety off, we look at it as it happens: what you feel in your body, what you're avoiding, what you're not letting yourself want or say. Anxiety often carries something that hasn't found its place yet; becoming aware of it is usually where it starts to loosen.",
          "As a psychologist I don't prescribe medication. If it seems useful, I can suggest you speak to your GP or a psychiatrist alongside therapy."
        ]
      }
    ],
    note: CRISIS_EN,
    price: PRICE_EN,
    faq: [
      ['Do I need a diagnosis to start?', "No. You only need to feel that something isn't going well and that you'd like help with it."],
      ['How long does anxiety therapy take?', 'It is a medium to long process, usually several months or more: understanding what keeps anxiety going takes time, and I do not offer quick fixes. We review progress together throughout, and I can also see you for an acute crisis.'],
      ['Can I do sessions online?', 'Yes, by video call from anywhere in Spain. You just need a quiet, private space.'],
      ['I already take medication. Can I still do therapy?', 'Yes. Therapy and medication are often combined. Just let me know so we can take it into account.']
    ]
  },
  {
    lang: 'en',
    file: 'therapy-for-expats.html',
    title: 'Expat Therapist in Barcelona & Spain | Counselling in English',
    desc: 'Expat therapist in Barcelona: therapy and counseling in English for expats, international students and relocated professionals. Native-speaking psychologist, Eixample or online across Spain.',
    crumb: 'Therapy for expats',
    h1: 'Therapy and counselling for expats in Barcelona',
    lead: "Moving to Barcelona can be exciting and, at the same time, lonely and disorienting. I'm half English and have lived between two cultures myself, and I offer therapy and counselling in English to expats, international students and relocated professionals, in person or online.",
    sections: [
      {
        h: 'What expats often bring to therapy',
        list: [
          ['Adjusting to a new country', 'Culture shock, bureaucracy and the gap between what you expected and what daily life is really like.'],
          ['Loneliness', 'Building a social life from scratch, or feeling alone even when you are surrounded by people.'],
          ['Identity', 'Not feeling fully at home here or there, and questions about who you are in a new context.'],
          ['Relationships and family', 'Long-distance relationships, a partner who moved for you or you for them, and family back home.'],
          ['Grief from a distance', 'Losses, illness or important events at home that you live through from far away.'],
          ['Staying or going', 'Deciding whether to settle in Spain, move on or return home.']
        ]
      },
      {
        h: 'How we work',
        p: [
          'We start by understanding your situation: why you came, what has been hard and what you would like to change. Then we set goals and work on them together, at a pace that suits you.',
          "I work from Gestalt psychotherapy and relational psychoanalysis: we pay attention to what's happening now, in your life and in the session, and to how you're taking part in it. Sessions can be entirely in English, or move between English and Spanish if you're learning the language and want to.",
          'I also work with international students, including online sessions from anywhere in Spain.'
        ]
      },
      PROCESS_EN
    ],
    price: PRICE_EN,
    faq: [
      ["Can I start therapy if I don't speak Spanish?", 'Yes. The whole process can be in English: the first call, sessions, messages and invoices.'],
      ['Is this counseling, counselling or psychotherapy?', "Whatever you call it, it's the same thing here: talking therapy with a licensed health psychologist (Psicólogo General Sanitario, COPC 30868), which is the professional title required in Spain to offer psychological care privately. I'm also trained as a Gestalt psychotherapist."],
      ['Do you work with international students?', 'Yes. Many students come to therapy for stress, loneliness, homesickness or decisions about the future.'],
      ['I live outside Barcelona. Can we work online?', 'Yes, by video call from anywhere in Spain.'],
      ['Can you provide invoices for my insurance?', 'I provide an invoice for every session. Whether it is reimbursed depends on your insurer, so check your policy first.'],
      ['Where are sessions held?', WHERE_EN],
      ['How long does therapy take?', "It's usually a medium to long process. The first three sessions are exploratory and in the fourth we set goals; from there we review progress together. I don't offer quick fixes, but I can also see you for an acute crisis."]
    ]
  },
  {
    lang: 'en',
    file: 'depression-therapy-in-english.html',
    title: 'Depression Therapy in English | Barcelona & Online in Spain',
    desc: 'Therapy for depression and low mood in English with a native-speaking psychologist in Barcelona (Eixample) or online across Spain. Free 15-minute call.',
    crumb: 'Depression therapy in English',
    h1: 'Depression therapy in English in Barcelona',
    lead: "Help with low mood, loss of motivation and the sense that nothing quite matters any more, from a licensed psychologist who is a native English speaker. In person in the Eixample or online from anywhere in Spain.",
    sections: [
      {
        h: 'What depression can feel like',
        list: [
          ['Low mood most days', 'Sadness, emptiness or numbness that lasts for weeks rather than days.'],
          ['Loss of interest', 'Things you used to enjoy feel flat, and it takes a huge effort to start anything.'],
          ['Tiredness and sleep', 'Sleeping too much or too little, and waking up already exhausted.'],
          ['Harsh self-criticism', 'Thoughts of being a failure, a burden or not good enough.'],
          ['Withdrawing', 'Cancelling plans, not answering messages and spending more time alone.'],
          ['Far from home', 'Living abroad can deepen low mood: fewer people around you, less sunlight in winter, and no one who has known you for years.']
        ]
      },
      {
        h: 'How we work',
        p: [
          'In the first sessions we look at how you are now, how long it has been like this and what may be feeding it. We agree on goals that feel realistic, even if right now everything feels difficult.',
          'I work from Gestalt psychotherapy and relational psychoanalysis: making room for what you feel instead of fighting it, and noticing, here and now, how you relate to yourself and to others. Often the flatness of depression is covering something else, such as anger, grief or a desire you gave up on, and it is worth meeting it.',
          "As a psychologist I don't prescribe medication. When depression is severe, therapy often works best alongside a GP or psychiatrist, and I can help you take that step."
        ]
      }
    ],
    note: CRISIS_EN,
    price: PRICE_EN,
    faq: [
      ['How do I know if it is depression or just a bad patch?', "If low mood, tiredness or loss of interest last more than a couple of weeks and affect your work, relationships or sleep, it's worth talking to someone. We can look at it together in the free call."],
      ['Can therapy help without medication?', 'For many people, yes, especially with mild to moderate depression. In more severe cases a combination of therapy and medication usually works best.'],
      ['Can we do sessions online?', 'Yes, by video call from anywhere in Spain. For some people with depression, not having to leave the house makes it easier to start.'],
      ['How often are sessions?', 'We agree on the frequency together, depending on how you are and what you need.']
    ]
  },
  {
    lang: 'en',
    file: 'burnout-therapy-in-english.html',
    alt: { es: 'psicologo-estres-burnout-barcelona.html' },
    title: 'Burnout & Work Stress Therapy in English | Barcelona & Online',
    desc: 'Therapy in English for burnout and work stress with a native-speaking psychologist in Barcelona or online across Spain. Evening sessions, free 15-min call.',
    crumb: 'Burnout therapy in English',
    h1: 'Burnout and work stress therapy in English',
    lead: "For professionals who can no longer switch off: exhaustion, irritability and the feeling of never getting on top of things. Therapy in English with a native-speaking psychologist, in the Eixample or online, with evening appointments.",
    sections: [
      {
        h: 'Signs of burnout',
        list: [
          ['Exhaustion', 'Tired all the time, even after a weekend or holiday.'],
          ['Cynicism and distance', 'Caring less about work you used to value, or feeling detached from colleagues and clients.'],
          ['Not switching off', 'Checking email late at night, thinking about work in bed and struggling to rest.'],
          ['Irritability', 'A shorter fuse with your partner, friends or yourself.'],
          ['Physical signs', 'Headaches, stomach problems, getting ill more often or tension in your neck and shoulders.'],
          ['Working in a second language', 'Relocated professionals often carry extra load: a new culture at work, a new language and less support outside it.']
        ]
      },
      {
        h: 'How we work',
        p: [
          'We look at what is driving the overload: the demands of the job, how you respond to them, and patterns such as perfectionism or difficulty saying no.',
          'From Gestalt psychotherapy, we work on noticing your limits as they appear, recognising what you keep doing even though it costs you, and taking responsibility for your choices about work from a clearer place.',
          'Sessions run Monday to Friday, at midday or in the afternoon and early evening, so they can fit around a working day.'
        ]
      }
    ],
    price: PRICE_EN,
    faq: [
      ['Is burnout a diagnosis?', "Burnout is recognised by the World Health Organization as an occupational phenomenon, not a medical diagnosis. You don't need a diagnosis to start therapy."],
      ['Do you offer evening sessions?', 'Yes. Sessions run until 8 pm on Monday, Tuesday and Thursday, and until 7 pm on Wednesday. Fridays finish at 6:15 pm.'],
      ['Can I do sessions online from the office or home?', 'Yes, by video call from anywhere in Spain, as long as you have a private space.'],
      ['Will my employer find out?', 'No. Therapy is confidential, and invoices are issued to you.']
    ]
  },
  {
    lang: 'en',
    file: 'grief-counselling-in-english.html',
    alt: { es: 'psicologo-duelo-barcelona.html' },
    title: 'Grief Counselling in English | Barcelona & Online in Spain',
    desc: 'Grief counselling in English with a native-speaking psychologist in Barcelona or online: bereavement, loss from abroad, break-ups. Free 15-min call.',
    crumb: 'Grief counselling in English',
    h1: 'Grief counselling in English in Barcelona',
    lead: 'Support after the death of someone close, a loss lived from abroad, a break-up or a major life change. In English with a licensed psychologist who is a native speaker, in person or online.',
    sections: [
      {
        h: 'Losses people bring to therapy',
        list: [
          ['Bereavement', 'The death of a parent, partner, friend or pet, whether recent or years ago.'],
          ['Grieving from abroad', 'Losing someone back home while living in Spain: missing the funeral, guilt about the distance, grieving without the people who knew them.'],
          ['Break-ups and divorce', 'The end of a relationship, and with it a shared life and plans for the future.'],
          ['Life changes', 'Leaving a country, a career or a version of yourself behind.'],
          ['Grief that gets stuck', "When months or years later the pain still feels as raw as at the start, or you feel you can't let yourself grieve at all."]
        ]
      },
      {
        h: 'How we work',
        p: [
          "Grief isn't something to fix or rush. In therapy we make space for what you feel, including what is hard to say elsewhere: anger, guilt, relief or numbness.",
          'Gestalt therapy offers specific ways to work with what was left unsaid and with saying goodbye. Over time the aim is to carry the loss in a way that lets you keep living, not to forget.'
        ]
      }
    ],
    note: CRISIS_EN,
    price: PRICE_EN,
    faq: [
      ['How do I know if I need help with grief?', "There is no right timeline. It can help to talk to someone if the pain is getting in the way of daily life, if you feel stuck, or if you simply don't have space to grieve elsewhere."],
      ['Is it too soon, or too late, to start?', 'Neither. Some people come in the first weeks; others years later.'],
      ['Can we do sessions online?', 'Yes, by video call from anywhere in Spain.'],
      ['Do you work with grief after a break-up?', 'Yes. Losing a relationship is also a loss, and it often deserves the same care.']
    ]
  },
  {
    lang: 'en',
    file: 'online-therapy-in-english-spain.html',
    title: 'Online Therapy in English Across Spain | Licensed Psychologist',
    desc: 'Online therapy in English anywhere in Spain with a licensed, native-speaking psychologist (COPC 30868). Video sessions at €70. Free 15-minute call.',
    crumb: 'Online therapy in English in Spain',
    h1: 'Online therapy in English, anywhere in Spain',
    lead: "Video sessions in English with a licensed psychologist registered in Spain (COPC 30868) who is a native English speaker. Wherever you live, from Madrid or Valencia to a small village, you don't have to translate yourself to get help.",
    sections: [
      {
        h: 'Who online therapy suits',
        list: [
          ['Expats outside the big cities', 'Where it is hard to find a psychologist who works in English.'],
          ['Busy professionals', 'No travel time: a session fits into a lunch break or after work.'],
          ['International students', 'Support from your own room, in your own language.'],
          ['People who travel', 'Continuity of care while you move around Spain.'],
          ['Low energy or anxiety', 'When getting to an appointment is itself a barrier.']
        ]
      },
      {
        h: 'How it works',
        p: [
          'We start with a free 15-minute call to see what you need and whether I am the right person. Sessions then take place by video call: you only need a stable connection and a private space where you can talk freely.',
          'The work is the same as in person: Gestalt psychotherapy and relational psychoanalysis, attending to what happens in the present, including between us on the screen. Research on online therapy shows it is effective for many common problems, such as anxiety and depression.',
          'If you are ever in Barcelona, sessions can also be in person at my practice in the Eixample.'
        ]
      }
    ],
    price: PRICE_EN,
    faq: [
      ['Is online therapy as effective as in person?', 'For most common difficulties, such as anxiety, depression and stress, research shows similar results. We can also review together whether it is working for you.'],
      ['Are you licensed to practise in Spain?', "Yes. I'm a licensed health psychologist (Psicólogo General Sanitario), registered with the Official College of Psychologists of Catalonia under no. 30868."],
      ['How much does it cost and how do I pay?', 'Each session is €70, the same as in person. You can pay by Bizum or bank transfer (or cash in person), and you receive an invoice for every session.']
    ]
  },
  {
    lang: 'es',
    file: 'psicologo-ansiedad-barcelona.html',
    alt: { en: 'anxiety-therapy-in-english.html' },
    title: 'Psicólogo de ansiedad en Barcelona | Terapia en el Eixample',
    desc: 'Terapia y tratamiento psicológico de la ansiedad en el Eixample, Barcelona: estrés, preocupación constante y ataques de pánico. También online. 70 €. Llamada gratuita.',
    crumb: 'Psicólogo para la ansiedad',
    h1: 'Psicólogo para la ansiedad en Barcelona',
    lead: 'Terapia y tratamiento psicológico para la ansiedad, el estrés y los ataques de pánico con un psicólogo general sanitario colegiado. En consulta en el Eixample o por videollamada desde cualquier lugar de España.',
    sections: [
      {
        h: 'Cómo puede manifestarse la ansiedad',
        list: [
          ['Preocupación constante', 'Pensamientos que dan vueltas y cuesta apagar, sobre todo por la noche.'],
          ['Ataques de pánico', 'Episodios repentinos de taquicardia, falta de aire o miedo a perder el control.'],
          ['Tensión física', 'Opresión en el pecho, contracturas, problemas digestivos, dolor de cabeza o agotamiento.'],
          ['Evitación', 'Decir que no a planes, aplazar llamadas o evitar situaciones que te desbordan.'],
          ['Estrés laboral', 'La sensación de no llegar nunca a todo y de no poder descansar de verdad.'],
          ['Problemas de sueño', 'Dificultad para dormirte o despertarte de madrugada con la cabeza a mil.']
        ]
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'En las primeras sesiones vemos cuándo empezó la ansiedad, qué la dispara y qué la mantiene.',
          'Trabajo desde la psicoterapia Gestalt y el psicoanálisis relacional. En lugar de intentar apagar la ansiedad, la miramos mientras aparece: qué sientes en el cuerpo, qué estás evitando, qué no te permites querer o decir. La ansiedad muchas veces lleva algo que todavía no ha encontrado su lugar, y darte cuenta de ello suele ser el principio de que se afloje.',
          'Como psicólogo no receto medicación. Si es útil, puedo sugerirte que lo consultes con tu médico de cabecera o con un psiquiatra a la vez que haces terapia.'
        ]
      },
      PROCESS_ES
    ],
    note: CRISIS_ES,
    price: PRICE_ES,
    faq: [
      ['¿Necesito un diagnóstico para empezar?', 'No. Basta con sentir que algo no va bien y que quieres ayuda.'],
      ['¿Cuánto dura la terapia para la ansiedad?', 'Es un proceso de duración media o larga, normalmente de varios meses o más: entender qué mantiene la ansiedad requiere tiempo y no ofrezco soluciones rápidas. Revisamos el avance juntos y también puedo atender una crisis puntual.'],
      ['¿Se puede hacer online?', 'Sí, por videollamada desde cualquier lugar de España. Solo necesitas un espacio tranquilo y privado.'],
      ['Ya tomo medicación. ¿Puedo hacer terapia?', 'Sí. Es habitual combinar terapia y medicación. Solo dímelo para tenerlo en cuenta.'],
      ['¿Dónde son las sesiones?', WHERE_ES],
      ['¿Cuánto cuesta una sesión?', '70 € por sesión individual, de 45 a 50 minutos.']
    ]
  },
  {
    lang: 'es',
    file: 'psicologo-duelo-barcelona.html',
    alt: { en: 'grief-counselling-in-english.html' },
    title: 'Psicólogo de duelo en Barcelona (Eixample) | Terapia de duelo',
    desc: 'Psicólogo de duelo en el Eixample, Barcelona, y online: muerte de un ser querido, duelo a distancia, rupturas. Castellano, catalán o inglés. 70 €. Llamada gratuita.',
    crumb: 'Psicólogo para el duelo',
    h1: 'Psicólogo para el duelo en Barcelona',
    lead: 'Acompañamiento tras la muerte de alguien cercano, una ruptura o un gran cambio vital. Con un psicólogo general sanitario colegiado, en el Eixample o por videollamada.',
    sections: [
      {
        h: 'Pérdidas que se trabajan en terapia',
        list: [
          ['Muerte de un ser querido', 'Un padre o una madre, la pareja, un amigo o una mascota, reciente o de hace años.'],
          ['Duelo a distancia', 'Perder a alguien en otro país o en otra ciudad, sin poder despedirte como te habría gustado.'],
          ['Rupturas y divorcios', 'El final de una relación y, con ella, de una vida y unos planes compartidos.'],
          ['Cambios vitales', 'Dejar atrás un país, un trabajo o una etapa de tu vida.'],
          ['Duelo que no avanza', 'Cuando meses o años después el dolor sigue igual de intenso, o sientes que no te has permitido llorar la pérdida.']
        ]
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'El duelo no es algo que haya que arreglar ni acelerar. En terapia hacemos espacio a lo que sientes, también a lo que cuesta decir en otros sitios: rabia, culpa, alivio o insensibilidad.',
          'La terapia Gestalt tiene formas específicas de trabajar lo que quedó sin decir y la despedida. Con el tiempo, el objetivo no es olvidar, sino poder llevar la pérdida de una forma que te deje seguir viviendo.'
        ]
      },
      PROCESS_ES
    ],
    note: CRISIS_ES,
    price: PRICE_ES,
    faq: [
      ['¿Cómo sé si necesito ayuda con el duelo?', 'No hay un tiempo correcto. Puede ayudarte hablar con alguien si el dolor interfiere en tu día a día, si sientes que te has quedado atascado o si no tienes otro espacio donde vivirlo.'],
      ['¿Es demasiado pronto, o demasiado tarde, para empezar?', 'Ninguna de las dos cosas. Hay quien viene las primeras semanas y quien viene años después.'],
      ['¿Se puede hacer online?', 'Sí, por videollamada desde cualquier lugar de España.'],
      ['¿También trabajas el duelo tras una ruptura?', 'Sí. Perder una relación también es una pérdida y merece el mismo cuidado.'],
      ['¿Cuánto dura la terapia de duelo?', 'Suele ser un proceso de duración media o larga. Las tres primeras sesiones son de exploración y en la cuarta fijamos objetivos; a partir de ahí revisamos juntos cómo avanza. Si estás en un momento agudo justo después de una pérdida, también puedo atenderte en una crisis puntual.'],
      ['¿Dónde son las sesiones?', WHERE_ES],
      ['¿Cuánto cuesta una sesión?', '70 € por sesión individual, de 45 a 50 minutos.']
    ]
  },
  {
    lang: 'es',
    file: 'psicologo-eixample.html',
    title: 'Psicólogo en el Eixample (Barcelona) | Consulta en Diputació 153',
    desc: 'Psicólogo en el Eixample: consulta en Carrer de la Diputació 153 (metro Urgell) y en Clínica ART (Diputació 176). Terapia individual en castellano, catalán o inglés. 70 €.',
    crumb: 'Psicólogo en el Eixample',
    h1: 'Psicólogo en el Eixample, Barcelona',
    lead: 'Atiendo en Carrer de la Diputació 153, en el Eixample, a pocos minutos a pie del metro Urgell. Terapia individual para adolescentes, adultos y mayores de 65, en castellano, catalán o inglés.',
    sections: [
      {
        h: 'Con qué te puedo ayudar',
        list: [
          ['Ansiedad y estrés', 'Preocupación constante, ataques de pánico, problemas de sueño o tensión física.'],
          ['Estado de ánimo bajo', 'Tristeza, apatía o la sensación de que nada te motiva.'],
          ['Relaciones', 'Dificultades en tus relaciones (de pareja, familiares o de otro tipo), patrones que se repiten y dependencia emocional. Trabajo en terapia individual y de pareja.'],
          ['Duelo', 'Pérdidas, rupturas y cambios vitales difíciles de procesar.'],
          ['Autoestima', 'Autocrítica, inseguridad y la sensación de no ser suficiente.'],
          ['Adicciones', 'Consumo problemático de alcohol u otras sustancias y conductas compulsivas.']
        ]
      },
      {
        h: 'Cómo llegar y horarios',
        p: [
          '<strong>Dirección:</strong> Carrer de la Diputació 153, 08011 Barcelona. <a href="https://www.google.com/maps/search/?api=1&amp;query=Marc+Hampshire+Psic%C3%B3logo&amp;query_place_id=ChIJhSbvF2-jpBIR5Y-FHlcnc84" target="_blank" rel="noopener">Ver en Google Maps</a>.',
          '<strong>Metro:</strong> Urgell (L1), a pocos minutos a pie.',
          '<strong>También en Clínica ART:</strong> Carrer de la Diputació 176, 08011 Barcelona, también en el Eixample.',
          '<strong>Horario:</strong> de lunes a viernes: lunes de 15:30 a 20:00; martes de 12:00 a 14:00 y de 16:00 a 20:00; miércoles de 12:00 a 14:00 y de 16:00 a 19:00; jueves de 16:00 a 20:00 (online), y viernes de 16:30 a 18:15.',
          'Si no puedes venir, las sesiones también pueden ser por videollamada desde cualquier lugar de España.'
        ]
      }
    ],
    price: PRICE_ES,
    faq: [
      ['¿Cómo pido la primera cita?', 'Puedes reservar una llamada gratuita de 15 minutos, reservar directamente una sesión presencial o escribirme por WhatsApp.'],
      ['¿Atiendes en catalán o en inglés?', 'Sí. Atiendo en castellano, catalán e inglés.'],
      ['¿Cómo se paga?', 'Por Bizum, transferencia o en efectivo (el efectivo, siempre bienvenido 😉), y recibes factura de cada sesión.'],
      ['¿Trabajas con adolescentes?', 'Sí, con adolescentes, adultos y personas mayores de 65 años.'],
      ['¿Cuánto dura una terapia?', 'Es un proceso de duración media o larga: las tres primeras sesiones son de exploración y en la cuarta fijamos objetivos. No trabajo con soluciones rápidas, aunque también atiendo crisis puntuales.']
    ]
  },
  {
    lang: 'es',
    file: 'psicologo-autoestima-barcelona.html',
    title: 'Psicólogo de autoestima en Barcelona | Marc Hampshire',
    desc: 'Terapia para la autoestima en el Eixample, Barcelona, y online: autoexigencia, inseguridad, necesidad de aprobación y autocrítica. Castellano, catalán o inglés. 70 €.',
    crumb: 'Psicólogo para la autoestima',
    h1: 'Psicólogo para la autoestima en Barcelona',
    lead: 'Si te tratas con más dureza que a nadie, te cuesta poner límites o nada de lo que haces te parece suficiente. Con un psicólogo general sanitario colegiado, en el Eixample o por videollamada.',
    sections: [
      {
        h: 'Cuándo la autoestima pide atención',
        list: [
          ['Autoexigencia y perfeccionismo', 'Nada de lo que haces está del todo bien, descansar te genera culpa y los logros casi no se disfrutan.'],
          ['Necesidad de aprobación', 'Te cuesta decir que no, te adaptas a lo que esperan los demás y luego no sabes muy bien qué quieres tú.'],
          ['Compararte todo el rato', 'Con amigos, con compañeros o con lo que ves en redes, y siempre sales perdiendo.'],
          ['Inseguridad en las relaciones', 'Miedo a molestar, a no estar a la altura o a que te dejen, y relaciones que te hacen sentir menos.'],
          ['Una voz crítica que viene de lejos', 'Mensajes que aprendiste pronto y que todavía hoy marcan cómo te hablas.']
        ]
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'La autoestima no se arregla repitiendo frases positivas. Se construye en la manera en que te relacionas contigo y con los demás, y eso lleva tiempo.',
          'En terapia nos fijamos en cómo aparece esa voz crítica aquí y ahora: qué te dice, cómo te la dices y qué haces cuando la escuchas. Trabajo desde la psicoterapia Gestalt y el psicoanálisis relacional, así que también prestamos atención a lo que ocurre entre tú y yo en la sesión, que muchas veces es el primer lugar donde puedes probar a tratarte de otra manera.'
        ]
      },
      PROCESS_ES
    ],
    note: CRISIS_ES,
    price: PRICE_ES,
    faq: [
      ['¿Cómo sé si lo mío es un problema de autoestima?', 'Si a menudo te sientes insuficiente, dependes mucho de lo que piensen los demás o te cuesta reconocer lo que haces bien, vale la pena hablarlo. En la llamada gratuita lo vemos juntos.'],
      ['¿Cuánto dura la terapia?', 'Suele ser un proceso de duración media o larga, sobre todo cuando la autocrítica viene de lejos. Las tres primeras sesiones son de exploración y en la cuarta fijamos objetivos; a partir de ahí revisamos juntos cómo avanza.'],
      ['¿La autoestima tiene que ver con mis relaciones?', 'Muchas veces sí. Cómo te ves influye en cómo te vinculas, y al revés. Si es lo que más te preocupa, mira también la página de <a href="/psicologo-relaciones-pareja-barcelona.html">relaciones y pareja</a>.'],
      ['¿Se puede hacer online?', 'Sí, por videollamada desde cualquier lugar de España.'],
      ['¿Dónde son las sesiones?', WHERE_ES],
      ['¿Cuánto cuesta una sesión?', '70 € por sesión individual, de 45 a 50 minutos.']
    ]
  },
  {
    lang: 'es',
    file: 'psicologo-relaciones-pareja-barcelona.html',
    title: 'Psicólogo de pareja y relaciones en Barcelona | Marc Hampshire',
    desc: 'Terapia individual y de pareja en el Eixample, Barcelona, y online: dependencia emocional, celos, rupturas y patrones que se repiten. 70 € individual, 90 € pareja.',
    crumb: 'Psicólogo para relaciones y pareja',
    h1: 'Psicólogo para relaciones y pareja en Barcelona',
    lead: 'Cuando tus relaciones te dan más angustia que calma, o acabas siempre en el mismo sitio. Terapia individual con un psicólogo general sanitario colegiado, en el Eixample o por videollamada.',
    sections: [
      {
        h: 'Qué se puede trabajar',
        list: [
          ['Patrones que se repiten', 'Parejas distintas y el mismo final, el mismo tipo de persona o el mismo papel.'],
          ['Dependencia emocional', 'Sentir que no puedes estar bien sin la otra persona, o aguantar más de lo que querrías por miedo a perderla.'],
          ['Celos e inseguridad', 'Dudas constantes, necesidad de comprobar y miedo a que te dejen.'],
          ['Conflictos y comunicación', 'Discusiones que acaban siempre igual, cosas que no os decís o la sensación de que no te entiende.'],
          ['Dudas y rupturas', 'No saber si seguir o dejarlo, o una ruptura que no consigues digerir.'],
          ['Más allá de la pareja', 'Relaciones familiares, de amistad o de trabajo en las que te cuesta poner límites o mostrarte como eres.']
        ]
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'La forma en que nos vinculamos se aprende pronto y tiende a repetirse. En terapia intentamos entender la tuya: qué buscas en los demás, qué temes y qué haces, a veces sin darte cuenta, para protegerte.',
          'Trabajo desde la psicoterapia Gestalt y el psicoanálisis relacional. La propia relación terapéutica es parte del proceso: un lugar donde esos patrones aparecen, donde puedes verlos mientras ocurren y probar formas nuevas de estar con otra persona.',
          'Trabajo en terapia individual y también hago terapia de pareja, con los dos miembros. Si no sabes qué encaja más, lo vemos en la llamada gratuita.'
        ]
      },
      PROCESS_ES
    ],
    note: 'Si sufres violencia en tu relación, puedes llamar al 016 (gratuito y confidencial, las 24 horas). En una emergencia, llama al 112.',
    price: PRICE_ES,
    faq: [
      ['¿Haces terapia de pareja?', 'Sí. Hago terapia individual y de pareja; la sesión de pareja cuesta 90 €. Muchas dificultades de pareja también se pueden trabajar desde uno mismo.'],
      ['¿Me puede ayudar si mi pareja no quiere venir?', 'Sí. Cuando cambia tu manera de estar en la relación, la relación también se mueve.'],
      ['¿Y si ahora no tengo pareja?', 'También. Muchas personas vienen precisamente porque les cuesta empezar o mantener una relación.'],
      ['¿También trabajas las rupturas?', 'Sí. Perder una relación es una pérdida; puedes leer más en la página de <a href="/psicologo-duelo-barcelona.html">duelo</a>.'],
      ['¿Se puede hacer online?', 'Sí, por videollamada desde cualquier lugar de España.'],
      ['¿Dónde son las sesiones?', WHERE_ES],
      ['¿Cuánto cuesta una sesión?', '70 € por sesión individual, de 45 a 50 minutos.']
    ]
  },
  {
    lang: 'es',
    file: 'psicologo-estres-burnout-barcelona.html',
    alt: { en: 'burnout-therapy-in-english.html' },
    title: 'Psicólogo para estrés y burnout en Barcelona | Marc Hampshire',
    desc: 'Terapia para el estrés crónico y el burnout en el Eixample, Barcelona, y online: agotamiento, desconexión, insomnio y dificultad para parar. Horario de tarde. 70 €.',
    crumb: 'Psicólogo para el estrés y el burnout',
    h1: 'Psicólogo para el estrés y el burnout en Barcelona',
    lead: 'Estás siempre cansado, el trabajo te desborda y ya no recuerdas qué era descansar de verdad. Con un psicólogo general sanitario colegiado, en el Eixample o por videollamada, en horario de tarde.',
    sections: [
      {
        h: 'Señales de que el estrés se ha vuelto demasiado',
        list: [
          ['Agotamiento que no se va', 'Descansas el fin de semana o en vacaciones y el cansancio sigue ahí.'],
          ['Desconexión y cinismo', 'Lo que antes te importaba ahora te da igual o te irrita, y vas en piloto automático.'],
          ['No poder parar', 'Revisas el correo fuera de horario, te cuesta decir que no y te sientes culpable si no produces.'],
          ['Irritabilidad', 'Menos paciencia con tu pareja, tus amigos o contigo mismo.'],
          ['El cuerpo avisa', 'Insomnio, tensión en cuello y hombros, dolores de cabeza, problemas digestivos o enfermar más a menudo.'],
          ['Después de una baja', 'Volver al trabajo con miedo a que se repita, o no tener claro si quieres volver.']
        ]
      },
      {
        h: 'Cómo trabajamos',
        p: [
          'El burnout no aparece por ser débil ni por organizarte mal. Suele aparecer cuando lo que te exige el entorno y lo que te exiges tú se juntan durante demasiado tiempo.',
          'En terapia miramos las dos partes: qué está sobrecargándote y qué te lleva a no parar, como la autoexigencia, la dificultad para poner límites o el miedo a decepcionar. Desde la psicoterapia Gestalt trabajamos para que notes tus límites cuando aparecen, reconozcas lo que sigues haciendo aunque te cueste caro y te hagas cargo de tus decisiones sobre el trabajo desde un lugar más claro.',
          'Atiendo de martes a viernes por la tarde, para que las sesiones encajen con una jornada laboral.'
        ]
      },
      PROCESS_ES
    ],
    note: CRISIS_ES,
    price: PRICE_ES,
    faq: [
      ['¿Qué diferencia hay entre estrés y burnout?', 'El estrés suele ir a picos, con momentos de alivio. En el burnout el agotamiento se vuelve crónico, aparecen la desconexión y la sensación de no rendir, y descansar ya no basta. La OMS lo reconoce como un fenómeno laboral, no como un diagnóstico médico.'],
      ['¿Tengo que estar de baja para empezar?', 'No. Muchas personas empiezan terapia precisamente para no llegar a la baja.'],
      ['¿Qué horarios tienes?', 'De lunes a viernes: lunes de 15:30 a 20:00; martes de 12:00 a 14:00 y de 16:00 a 20:00; miércoles de 12:00 a 14:00 y de 16:00 a 19:00; jueves de 16:00 a 20:00 (online), y viernes de 16:30 a 18:15.'],
      ['¿Se enterará mi empresa?', 'No. La terapia es confidencial y las facturas se emiten a tu nombre.'],
      ['¿Se puede hacer online?', 'Sí, por videollamada desde cualquier lugar de España. Si prefieres hacerla en inglés, mira <a href="/burnout-therapy-in-english.html">Burnout therapy in English</a>.'],
      ['¿Dónde son las sesiones?', WHERE_ES],
      ['¿Cuánto cuesta una sesión?', '70 € por sesión individual, de 45 a 50 minutos.']
    ]
  }
];

// --- Extra pages (new English, Spanish and Catalan pages) and cross-language links
const CONSTS = { PRICE_EN, PRICE_ES, PROCESS_EN, PROCESS_ES, WHERE_EN, WHERE_ES, CRISIS_EN, CRISIS_ES };
const EXTRA = [
  'terapia-gestalt-barcelona.html', 'gestalt-therapy-barcelona.html', 'psychotherapist-barcelona.html',
  'psicologo-depresion-barcelona.html', 'psicologo-online-espana.html', 'psicologo-en-ingles-barcelona.html'
];
const CA_KEEP = ['psicoleg-ansietat-barcelona.html', 'psicoleg-dol-barcelona.html', 'psicoleg-autoestima-barcelona.html', 'psicoleg-estres-burnout-barcelona.html',
  'psicoleg-relacions-barcelona.html', 'psicoleg-eixample.html', 'psicoleg-gestalt-barcelona.html', 'psicoleg-depressio-barcelona.html', 'psicoleg-en-linia-espanya.html'];
const KEEP = new Set(EXTRA.concat(CA_KEEP));
const NEW = require('./services-new-en.js')(CONSTS).concat(require('./services-new-es.js')(CONSTS), require('./services-new-ca.js')(CONSTS)).filter(x => KEEP.has(x.file));
const ALL = CORE.concat(NEW, require('./services-more.js')(CONSTS));

// Groups of equivalent pages in different languages (used for hreflang and the language switcher): [es, en, ca]
const GROUPS = [
  ['psicologo-ansiedad-barcelona.html', 'anxiety-therapy-in-english.html', 'psicoleg-ansietat-barcelona.html'],
  ['psicologo-duelo-barcelona.html', 'grief-counselling-in-english.html', 'psicoleg-dol-barcelona.html'],
  ['psicologo-estres-burnout-barcelona.html', 'burnout-therapy-in-english.html', 'psicoleg-estres-burnout-barcelona.html'],
  ['psicologo-depresion-barcelona.html', 'depression-therapy-in-english.html', 'psicoleg-depressio-barcelona.html'],
  ['terapia-gestalt-barcelona.html', 'gestalt-therapy-barcelona.html', 'psicoleg-gestalt-barcelona.html'],
  ['psicologo-online-espana.html', 'online-therapy-in-english-spain.html', 'psicoleg-en-linia-espanya.html'],
  ['psicologo-autoestima-barcelona.html', 'self-esteem-therapy-barcelona.html', 'psicoleg-autoestima-barcelona.html'],
  ['psicologo-relaciones-pareja-barcelona.html', 'relationship-therapy-barcelona.html', 'psicoleg-relacions-barcelona.html'],
  ['psicologo-eixample.html', 'psychologist-eixample-barcelona.html', 'psicoleg-eixample.html'],
  ['psicologo-en-ingles-barcelona.html', 'therapy-for-expats.html', 'psicoleg-en-angles-barcelona.html']
];
const BY_FILE = Object.fromEntries(ALL.map(s => [s.file, s]));
for (const g of GROUPS) {
  for (const f of g) {
    if (!BY_FILE[f]) throw new Error('Unknown page in GROUPS: ' + f);
    BY_FILE[f].alt = Object.fromEntries(g.filter(o => o !== f).map(o => [BY_FILE[o].lang, o]));
  }
}
require('./services-extra.js')(ALL);
// Price and location already appear in the price box and the contact block of every page: drop the repeated FAQs
const DUP_FAQ = /^(¿Dónde son las sesiones\?|¿Cuánto cuesta una sesión\?|Where are sessions held\?|How much does a session cost\?|On són les sessions\?|Quant costa una sessió\?)$/;
for (const s of ALL) s.faq = s.faq.filter(([q]) => !DUP_FAQ.test(q));
module.exports = ALL;
