
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.0,-326790.9526835078,0.8867486821988835];
FuzzerInjectionPoint(2);
const v3 = new Proxy(v0, {});
FuzzerInjectionPoint(3);
const v5 = new Proxy(v3, {});
FuzzerInjectionPoint(4);
v5.concat();
FuzzerInjectionPoint(5);