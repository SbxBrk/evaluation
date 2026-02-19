
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(289);
FuzzerInjectionPoint(2);
("function")["replaceAll"](289, ...v2, ..."fShA");
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);