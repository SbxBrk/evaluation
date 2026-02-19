
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(3319);
FuzzerInjectionPoint(2);
v3.fill();
FuzzerInjectionPoint(3);
const v6 = new Proxy(v3, WeakSet);
FuzzerInjectionPoint(4);
v6.concat(v3);
FuzzerInjectionPoint(5);