
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1[Symbol.species] = 10000;
FuzzerInjectionPoint(5);
const v8 = new ArrayBuffer(10000, Symbol);
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v8, "constructor", { enumerable: true, get: f9 });
FuzzerInjectionPoint(10);
try { v8.slice(10000); } catch (e) {}
FuzzerInjectionPoint(11);