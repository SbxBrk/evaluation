
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [93];
FuzzerInjectionPoint(2);
const v4 = String.fromCodePoint;
FuzzerInjectionPoint(3);
const v5 = Reflect.apply(v4, String, v3);
FuzzerInjectionPoint(4);
try { JSON.parse(v5, v4); } catch (e) {}
FuzzerInjectionPoint(5);