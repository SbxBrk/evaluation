
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [273.5610421810022,-211.5956484890511,-3.5962258121744934,0.004183243100658207,5.0];
FuzzerInjectionPoint(2);
let v1 = 268435439;
FuzzerInjectionPoint(3);
const v2 = v1++;
FuzzerInjectionPoint(4);
const v3 = [v2,v2];
FuzzerInjectionPoint(5);
v3.numeric = v0;
FuzzerInjectionPoint(6);
("R1").localeCompare(v1, "symbol", v3);
FuzzerInjectionPoint(7);