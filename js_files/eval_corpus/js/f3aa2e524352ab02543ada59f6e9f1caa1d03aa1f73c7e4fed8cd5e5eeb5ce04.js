
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [273.5610421810022,-211.5956484890511,-3.5962258121744934,0.004183243100658207,5.0];
FuzzerInjectionPoint(2);
const v2 = [268435439];
FuzzerInjectionPoint(3);
v2.numeric = v0;
FuzzerInjectionPoint(4);
("R1").localeCompare(268435439, "symbol", v2);
FuzzerInjectionPoint(5);