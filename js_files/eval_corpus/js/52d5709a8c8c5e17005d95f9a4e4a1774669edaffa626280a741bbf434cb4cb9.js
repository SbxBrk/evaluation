
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [];
FuzzerInjectionPoint(2);
const v4 = new Proxy(v1, {});
FuzzerInjectionPoint(3);
v4.length = 1;
FuzzerInjectionPoint(4);
JSON.stringify(v4, 65536n, 16);
FuzzerInjectionPoint(5);