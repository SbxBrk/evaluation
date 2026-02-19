
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1[Symbol.species] = v0;
FuzzerInjectionPoint(6);
const v8 = new ArrayBuffer();
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v8, "constructor", { enumerable: true, get: f9 });
FuzzerInjectionPoint(11);
try { v8.slice(v8, v0); } catch (e) {}
FuzzerInjectionPoint(12);