
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();
FuzzerInjectionPoint(2);
const v6 = [13,262];
FuzzerInjectionPoint(3);
v1[1] = Reflect.apply(String.fromCodePoint, String, v6);
FuzzerInjectionPoint(4);