
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = {};
FuzzerInjectionPoint(4);
v3.preventExtensions = f0;
FuzzerInjectionPoint(5);
const v5 = new Proxy(BigInt64Array, v3);
FuzzerInjectionPoint(6);
try { Object.seal(v5); } catch (e) {}
FuzzerInjectionPoint(7);