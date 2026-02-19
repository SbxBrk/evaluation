
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /zg/mdv;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    Object.defineProperty(a2, "lastIndex", { configurable: true, enumerable: true, value: a2 });
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1[Symbol.species] = f1;
FuzzerInjectionPoint(7);
Uint8Array.constructor = f1;
FuzzerInjectionPoint(8);
const v8 = v0[Symbol.split];
FuzzerInjectionPoint(9);
try { v8.call(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(10);