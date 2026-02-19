
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
~-4115n;
FuzzerInjectionPoint(2);
const v5 = new Proxy(Int16Array, {});
FuzzerInjectionPoint(3);
v5.BYTES_PER_ELEMENT = v5;
FuzzerInjectionPoint(4);