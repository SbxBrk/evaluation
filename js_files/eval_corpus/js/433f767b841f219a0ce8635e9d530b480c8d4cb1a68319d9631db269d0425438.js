
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0.arguments;
FuzzerInjectionPoint(5);
f0[Symbol.species] = v4;
FuzzerInjectionPoint(6);
const v8 = new ArrayBuffer(v4, Symbol);
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v8, "constructor", { enumerable: true, get: f9 });
FuzzerInjectionPoint(11);
v8.slice();
FuzzerInjectionPoint(12);