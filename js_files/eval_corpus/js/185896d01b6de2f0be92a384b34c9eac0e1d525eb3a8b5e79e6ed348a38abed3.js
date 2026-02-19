
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /zg/mdv;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1[Symbol.species] = f1;
FuzzerInjectionPoint(6);
Uint8Array.constructor = f1;
FuzzerInjectionPoint(7);
const v8 = v0[Symbol.split];
FuzzerInjectionPoint(8);
try { v8.call(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(9);