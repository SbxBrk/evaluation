
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [116,116,617];
FuzzerInjectionPoint(2);
const v6 = Reflect.apply(String.fromCodePoint, String, v4);
FuzzerInjectionPoint(3);
try { JSON.rawJSON(v6); } catch (e) {}
FuzzerInjectionPoint(4);