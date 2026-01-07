const personInfo = () => {
  setTimeout(() => {
    console.log("info");

    let rollno = [101, 102, 103];
    console.log(rollno);

    setTimeout(() => {
      const data = {
        name: "pooji",
        age: 24,
        qualification: "B.Tech",
      };

      console.log(
        `Student name ${data.name}, age is ${data.age} and qualification is ${data.qualification}`
      );
    }, 2000);
  }, 2000);
};

personInfo();
