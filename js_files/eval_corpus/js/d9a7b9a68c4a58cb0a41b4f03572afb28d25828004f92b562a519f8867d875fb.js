
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
const v4 = Array(3319);
FuzzerInjectionPoint(3);
const v6 = new Proxy(v4, v1);
FuzzerInjectionPoint(4);
v6.concat(v4, v1, 3319);
FuzzerInjectionPoint(5);