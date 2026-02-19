
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [34,13,"63515"];
FuzzerInjectionPoint(2);
const v7 = Reflect.apply(String.fromCodePoint, String, v5);
FuzzerInjectionPoint(3);
try { JSON.parse(v7); } catch (e) {}
FuzzerInjectionPoint(4);