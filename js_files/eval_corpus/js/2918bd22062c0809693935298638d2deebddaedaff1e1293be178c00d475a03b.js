
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [15545];
FuzzerInjectionPoint(2);
const v5 = Reflect.apply(String.fromCodePoint, String, v3);
FuzzerInjectionPoint(3);
try { JSON.parse(v5, String); } catch (e) {}
FuzzerInjectionPoint(4);