
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Date(268435439, 268435439);
FuzzerInjectionPoint(2);
v2.getUTCHours();
FuzzerInjectionPoint(3);
v2.getDate();
FuzzerInjectionPoint(4);