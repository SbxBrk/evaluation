
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [93,2.0,256];
FuzzerInjectionPoint(2);
const v6 = String.fromCodePoint;
FuzzerInjectionPoint(3);
const v7 = Reflect.apply(v6, String, v5);
FuzzerInjectionPoint(4);
try { JSON.parse(v7, v6); } catch (e) {}
FuzzerInjectionPoint(5);