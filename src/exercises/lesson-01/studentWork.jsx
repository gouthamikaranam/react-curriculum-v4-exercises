//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  //add variables here
  const name = 'Gouthami Karanam';
  const age = 31;
  const hobbies = [
    {
      no: 1,
      hobbie:
        "I'm a self-taught acrylic artist who loves exploring nature and turning its beauty into paintings.",
    },
    { no: 2, hobbie: 'I enjoy listening to music and love dancing.' },
    {
      no: 3,
      hobbie:
        'I love spending quality time with my child by creating fun DIY art and craft projects together.',
    },
    { no: 4, hobbie: 'I enjoy reading novels in my free time.' },
    {
      no: 5,
      hobbie:
        "Recently, I've made learning React one of my hobbies because I enjoy exploring new technologies and expanding my development skills.",
    },
  ];

  return (
    <div>
      <h1> About me </h1>
      <p>
        {' '}
        This is {name}, a {age} old living in the seattle with my family. I am
        excited to be part of the CTD program. I have background in azure
        support side where I have worked with azure subscription management,
        Identity Management. I am passionate about learning new technologies,
        improving my technical skills, and growing as a software developer. I am
        looking forward to learning alongside everyone, collaborating on
        projects, and building meaningful connections throughout the program.
      </p>
      <ul>
        {hobbies.map((hobbie) => (
          <li key={hobbie.no}> {hobbie.hobbie} </li>
        ))}
      </ul>
    </div>
  );
}
