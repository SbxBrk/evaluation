
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Math.acos();
FuzzerInjectionPoint(2);
const v4 = new Int16Array(2165);
FuzzerInjectionPoint(3);
v4.lastIndexOf(v1);
FuzzerInjectionPoint(4);