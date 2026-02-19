
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(128);
FuzzerInjectionPoint(2);
const v5 = new Float64Array(11);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return 11;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8(a9) {
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f6, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(10);
v5.constructor = f6;
FuzzerInjectionPoint(11);
v5.slice();
FuzzerInjectionPoint(12);