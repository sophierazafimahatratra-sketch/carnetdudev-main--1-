function classifyAge(age) {
  if (age <= 12) {
    console.log("enfant");
  } else if (age <= 17) {
    console.log("adolescent");
  } else if (age <= 65) {
    console.log("adulte");
  } else {
    console.log("senior");
  }
}