
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = Symbol.toPrimitive;
FuzzerInjectionPoint(8);
Object.defineProperty(Float64Array, v5, { get: f1, set: f2 });
FuzzerInjectionPoint(9);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
    const v10 = { ...Float64Array, __proto__: Float64Array };
FuzzerInjectionPoint(11);
    return a8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6(f2, f1, v5);
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);