
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0[Symbol.species] = f4;
FuzzerInjectionPoint(8);
const v8 = new ArrayBuffer();
FuzzerInjectionPoint(9);
function f9() {
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v8, "constructor", { enumerable: true, get: f9 });
FuzzerInjectionPoint(13);
try { v8.slice(); } catch (e) {}
FuzzerInjectionPoint(14);