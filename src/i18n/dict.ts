export type Locale = 'en' | 'hi'
export const LOCALES: Locale[] = ['en', 'hi']

const en = {
	htmlLang: 'en',
	nav: { about: 'About', work: 'Work', skills: 'Stack', projects: 'Projects', blog: 'Writing', impact: 'Impact', contact: 'Contact', top: 'Back to top', primary: 'Primary', cmd: 'Open command menu', terminal: 'Open terminal', fxOn: 'Turn visual effects on', fxOff: 'Reduce visual effects', switchLang: 'हिन्दी में देखें', switchHref: '/hi' },
	hero: { open: 'Open to opportunities', scroll: 'Scroll', resume: 'Résumé', github: 'Visit GitHub profile', skip: 'Skip to content' },
	about: 'DevOps, MLOps & Cloud Engineer passionate about automation, scalability, observability and building reliable infrastructure that empowers development teams.',
	summary: null as string | null,
	sections: {
		about: { eyebrow: 'About', title: 'Reliable systems,', accent: 'quietly built' },
		work: { eyebrow: 'Experience', title: 'Where I’ve', accent: 'shipped' },
		education: { eyebrow: 'Education', title: 'Foundations', accent: '' },
		skills: { eyebrow: 'Stack', title: 'The', accent: 'toolkit' },
		projects: { eyebrow: 'Selected work', title: 'Things I', accent: 'built' },
		blog: { eyebrow: 'Writing', title: 'Notes from', accent: 'production' },
		testimonials: { eyebrow: 'Kind words', title: 'What colleagues', accent: 'say' },
		impact: { eyebrow: 'Impact', title: 'Beyond the', accent: 'terminal' },
		contact: { eyebrow: 'Contact', title: 'Let’s', accent: 'talk' }
	},
	caseStudies: { heading: 'Case studies', cta: 'Read the case study' },
	stats: { years: 'Years shipping', companies: 'Companies', projects: 'Public projects', mentored: 'Engineers mentored' },
	blogRss: 'Subscribe via RSS',
	contactForm: {
		name: 'Name', email: 'Email', message: 'Message', send: 'Send message', sending: 'Sending…', sent: 'Sent — thank you!',
		errorInvalid: 'Please check the fields and try again.',
		errorGeneric: 'Could not send right now. You can email me directly instead.',
		errorRate: 'Too many messages — please try again in a few minutes.',
		orEmail: 'or email directly'
	}
}

const hi: typeof en = {
	htmlLang: 'hi',
	nav: { about: 'परिचय', work: 'अनुभव', skills: 'स्टैक', projects: 'प्रोजेक्ट', blog: 'लेख', impact: 'योगदान', contact: 'संपर्क', top: 'ऊपर जाएँ', primary: 'मुख्य मेनू', cmd: 'कमांड मेनू खोलें', terminal: 'टर्मिनल खोलें', fxOn: 'विज़ुअल इफ़ेक्ट चालू करें', fxOff: 'विज़ुअल इफ़ेक्ट कम करें', switchLang: 'View in English', switchHref: '/' },
	hero: { open: 'नए अवसरों के लिए उपलब्ध', scroll: 'नीचे देखें', resume: 'रिज़्यूमे', github: 'GitHub प्रोफ़ाइल देखें', skip: 'सामग्री पर जाएँ' },
	about: 'DevOps, MLOps और क्लाउड इंजीनियर — ऑटोमेशन, स्केलेबिलिटी, ऑब्ज़र्वेबिलिटी और भरोसेमंद इंफ्रास्ट्रक्चर बनाने का जुनून, ताकि डेवलपमेंट टीमें तेज़ी से आगे बढ़ सकें।',
	summary: `मैं DevOps, क्लाउड, इंफ्रास्ट्रक्चर ऑटोमेशन और MLOps में विशेषज्ञ हूँ। Kubernetes, Terraform, Ansible, Docker, CI/CD पाइपलाइन और ऑब्ज़र्वेबिलिटी जैसे टूल्स पर मेरा हाथ का अनुभव है। मैं क्लाउड-नेटिव आर्किटेक्चर डिज़ाइन और लागू करता हूँ जो स्केलेबल, सुरक्षित और मज़बूत हों।
    ओपन-सोर्स योगदानकर्ता के रूप में मैं वैश्विक टेक समुदाय के साथ मिलकर वास्तविक समस्याओं के समाधान साझा करता हूँ।
    मेरा लक्ष्य ऑटोमेशन के ज़रिए डेवलपमेंट और ऑपरेशंस के बीच की दूरी मिटाना है, ताकि टीमें क्लाउड में तेज़, सुरक्षित और समझदारी से शिप कर सकें।`,
	sections: {
		about: { eyebrow: 'परिचय', title: 'भरोसेमंद सिस्टम,', accent: 'चुपचाप तैयार' },
		work: { eyebrow: 'अनुभव', title: 'जहाँ मैंने', accent: 'शिप किया' },
		education: { eyebrow: 'शिक्षा', title: 'बुनियाद', accent: '' },
		skills: { eyebrow: 'स्टैक', title: 'मेरा', accent: 'टूलकिट' },
		projects: { eyebrow: 'चुने हुए काम', title: 'जो मैंने', accent: 'बनाया' },
		blog: { eyebrow: 'लेख', title: 'प्रोडक्शन से', accent: 'नोट्स' },
		testimonials: { eyebrow: 'सहकर्मियों की राय', title: 'लोग क्या', accent: 'कहते हैं' },
		impact: { eyebrow: 'योगदान', title: 'टर्मिनल से', accent: 'आगे' },
		contact: { eyebrow: 'संपर्क', title: 'आइए', accent: 'बात करें' }
	},
	caseStudies: { heading: 'केस स्टडी', cta: 'केस स्टडी पढ़ें' },
	stats: { years: 'वर्षों का अनुभव', companies: 'कंपनियाँ', projects: 'सार्वजनिक प्रोजेक्ट', mentored: 'इंजीनियरों को मार्गदर्शन' },
	blogRss: 'RSS से जुड़ें',
	contactForm: {
		name: 'नाम', email: 'ईमेल', message: 'संदेश', send: 'संदेश भेजें', sending: 'भेजा जा रहा है…', sent: 'भेज दिया — धन्यवाद!',
		errorInvalid: 'कृपया जानकारी जाँचकर दोबारा प्रयास करें।',
		errorGeneric: 'अभी संदेश नहीं भेजा जा सका। आप सीधे ईमेल कर सकते हैं।',
		errorRate: 'बहुत ज़्यादा संदेश — कृपया कुछ मिनट बाद प्रयास करें।',
		orEmail: 'या सीधे ईमेल करें'
	}
}

export const DICT: Record<Locale, typeof en> = { en, hi }
