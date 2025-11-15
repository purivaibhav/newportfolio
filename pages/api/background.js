const background = [
    {
        eduCards: [
            {
                id: 0,
                title: 'Government College of Engineering Aurangabad',
                degree: 'BTech, Computer System Engineering',
                detail: "Bachelor's Degree in Computer System Engineering from Government College Of Engineering Aurangabad.",
                year: '2020-2024'
            },
            {
                id: 1,
                title: 'Dr Chandrbhanu Sonvane Jr Science college',
                degree: 'HSC, MHT-CET, JEE',
                detail: "Completed 11th and 12th in PCMS cience from Peshawar Model Degree College.",
                year: '2018-2020'
            },
            {
                id: 2,
                title: 'Sarswati Vidyalay High School',
                degree: 'SSC, Science Subjects',
                detail: "Completed SSC subjects from Sarswati Vidyalay High School.",
                year: '2009-2018'
            },
        ]
    },
    {
        expCards: [
            {
                id: 1,
                title: 'Tata Consultancy Services',
                role: 'Full Stack Engineer',
                url: 'https://www.tcsion.com',
                desc: 'As a Fullstack Engineer, I use NextJS, React & JavaScript to build user interfaces for web applications.',
                year: '07/2024 - Present',
                location: 'Pune, Maharashtra, India'
            },
            {
                id: 2,
                title: 'Yulu Bikes',
                role: 'MERN Stack Developer',
                url: 'https://www.yulu.bike',
                desc: 'As an Developer, I work on this website and I use NextJS, MERN stack & JavaScript to build interactive websites.',
                year: '12/2023 - 06/2024',
                location: 'Bangalore, Karnataka, India'
            },
            {
                id: 3,
                title: 'MiniOrange',
                role: 'NextJS Developer',
                url: 'https://www.miniorange.com',
                desc: "I work there as a NextJs, MERN Developer, there I learned how to do CRUD'S operations in MERN, also I worked on MongoDB database management.",
                year: '05/2023 - 11/2023',
                location: 'Pune, Maharashtra, India'
            },

        ]
    }
]


export default function handler(req, res) {
    res.status(200).json(background)
}
