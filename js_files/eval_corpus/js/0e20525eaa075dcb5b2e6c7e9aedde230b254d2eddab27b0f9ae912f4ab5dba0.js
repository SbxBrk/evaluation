
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v8 = new SharedArrayBuffer();
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0[Symbol.species] = f4;
FuzzerInjectionPoint(9);
const v12 = new ArrayBuffer();
FuzzerInjectionPoint(10);
function f13() {
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v12, "constructor", { enumerable: true, get: f13 });
FuzzerInjectionPoint(14);
try { v12.slice(); } catch (e) {}
FuzzerInjectionPoint(15);