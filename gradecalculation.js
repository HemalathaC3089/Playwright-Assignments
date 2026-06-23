function getgrade(score) {
    switch (true) {
    case score >= 90:
      grade = "A";
      break;
    case score >= 80:
      grade = "B";
      break;
    case score >= 70:
      grade = "C";
      break;
    case score >= 60:
      grade = "D";
      break;
    case score >= 0:
      grade = "F";
      break;
    default:
      grade = "Invalid Score";
  }

  return grade;
}
console.log("Score: 95, Grade:", getgrade(95));
console.log("Score: 78, Grade:", getgrade(78))
console.log("Score: 55, Grade:", getgrade(55))