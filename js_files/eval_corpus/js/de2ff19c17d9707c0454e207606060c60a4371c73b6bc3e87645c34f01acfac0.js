
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 125;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
v0--;
FuzzerInjectionPoint(4);
const v6 = [v0,46311];
FuzzerInjectionPoint(5);
const v8 = Reflect.apply(String.fromCodePoint, String, v6);
FuzzerInjectionPoint(6);
try { JSON.parse(v8, String); } catch (e) {}
FuzzerInjectionPoint(7);