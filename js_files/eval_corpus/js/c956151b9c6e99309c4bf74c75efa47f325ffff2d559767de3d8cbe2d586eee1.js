
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(64);
FuzzerInjectionPoint(2);
v2.lastIndexOf();
FuzzerInjectionPoint(3);
("-8").replaceAll("-8");
FuzzerInjectionPoint(4);