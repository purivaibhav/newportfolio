// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
const recommendationCard = [
  {
    id: 0,
    name: 'Jithesh Jain',
    image: "images/Jiteshjain.jpeg",
    designation: 'React JS | NEXT JS | Node | GraphQL',
    view: "Hey everyone! I wanted to take a moment to recommend Vaibhav for any React.js opportunities. I had the pleasure of working with him on multiple projects where he showcased a strong understanding of React.js and Next.js concepts and delivered high-quality code. He consistently demonstrated a willingness to learn and grow, and his enthusiasm for tackling new challenges was contagious. Vaibhav is a reliable and dedicated team member who would be a great asset to any Next.js team. Highly recommended! 👍! 🌟",
    linkednURL: "https://www.linkedin.com/in/jitesh-jain-/"
  },
  {
    id: 1,
    name: 'Mujahed Ansari',
    image: "images/mujahed.jpeg",
    designation: 'Data Scientist | Machine Learning Engineer | Python Developer',
    view: "I had the privilege of working alongside Vaibhav on multiple university projects, and I must say, his talent and work ethic truly stood out. Recently, we were both part of the dynamic team at JMM Technologies, where vaibhav's professionalism and attention to detail shone brightly. I wholeheartedly endorse vaibhav for any opportunity that calls for a highly skilled and dedicated individual.",
    linkednURL: "https://www.linkedin.com/in/mujahed-ansari/"
  },
  {
    id: 2,
    name: 'Swaroop',
    image: "images/swaroop.jpeg",
    designation: 'NextJS | MERN | JavaScript | Tailwind | Sass | Bootstrap',
    view: "I wholeheartedly recommend Vaibhav as a talented NextJS frontend developer with an incredible flair for UI/UX design. His proficiency in Node.js further enhances his capabilities, allowing him to build robust and scalable applications. Vaibhav's attention to detail, problem-solving skills, and dedication to delivering exceptional results make him a valuable addition to any development team.",
    linkednURL: "https://www.linkedin.com/in/swaroop-talks/overlay/photo/"
  },
  {
    id: 3,
    name: 'Vishwanath KLS',
    image: "images/vishwanth.jpeg",
    designation: 'MERN Stack Developer at Productbox',
    view: "I highly recommend Osama Javed for web frontend development positions. Their expertise in ReactJS and Next.js, combined with their professionalism and dedication, make them an invaluable asset to any team.",
    linkednURL: "https://www.linkedin.com/in/kls-vishwanath/"
  },
]
export default function handler(req, res) {
  res.status(200).json(recommendationCard)
}
