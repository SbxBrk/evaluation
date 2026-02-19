
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = [34,13,"63515"];
FuzzerInjectionPoint(2);
v5.pop();
FuzzerInjectionPoint(3);
const v8 = Reflect.apply(String.fromCodePoint, String, v5);
FuzzerInjectionPoint(4);
try { JSON.parse(v8); } catch (e) {}
FuzzerInjectionPoint(5);