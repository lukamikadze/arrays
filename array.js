let students = ["Nika", "Ana", "Luka", "Mariam",  "Nino"];
students[5] = "Giorgi"
students.unshift("Salome");
students.pop();
students.shift();
students.sort();
students.splice(2, 1);
let newstudents =students.slice(0,2);
console.log(students.length);
console.log(students);
console.log(newstudents);

let group = {
name: "React Group",
students: ["Nika", "Ana", "Giorgi"]
};
group.students.unshift("Mariam");
group.students.pop();
group.students.push("Bacho", "Salome")
group.students.sort();

let newgroup = group.students.slice(0,2);

console.log(group.students.length)
console.log(group.students)
console.log(newgroup)

const studentsData = [
  {
    id: 1,
    personal: {
      name: "Nia",
      age: 21,
      contact: {
        email: "Nia@mail.com",
        phone: {
          countryCode: "+995",
          number: "555123456",
        },
      },
    },
    education: {
      university: "Ilia State University",
      skills: ["JavaScript", "React", "React Native"],
    },
  },
  {
    id: 2,
    personal: {
      name: "Ana",
      age: 22,
      contact: {
        email: "ana@mail.com",
        phone: {
          countryCode: "+995",
          number: "599987654",
        },
      },
    },
    education: {
      university: "TSU",
      skills: ["HTML", "CSS", "JavaScript"],
    },
  },
];
studentsData[0].education.skills.pop();
studentsData[0].education.skills.push("Expo");
console.log(studentsData[1].personal.name);
console.log(studentsData[1].personal.age);
console.log(studentsData[1].personal.contact.email);
console.log(
  studentsData[1].personal.contact.phone.countryCode.concat(
    studentsData[1].personal.contact.phone.number,
  ),
);

console.log(studentsData[0].education.university)
console.log(studentsData[0].education.skills)