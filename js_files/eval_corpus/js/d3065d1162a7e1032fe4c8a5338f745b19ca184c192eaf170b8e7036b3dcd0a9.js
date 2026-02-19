
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [15545,15545,"63515"];
FuzzerInjectionPoint(2);
const v6 = Reflect.apply(String.fromCodePoint, String, v4);
FuzzerInjectionPoint(3);
try { JSON.parse(v6); } catch (e) {}
FuzzerInjectionPoint(4);