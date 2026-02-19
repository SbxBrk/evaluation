
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [125,46311];
FuzzerInjectionPoint(2);
const v6 = Reflect.apply(String.fromCodePoint, String, v4);
FuzzerInjectionPoint(3);
try { JSON.parse(v6, String); } catch (e) {}
FuzzerInjectionPoint(4);
Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(5);