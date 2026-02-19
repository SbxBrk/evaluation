
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(11);
FuzzerInjectionPoint(2);
const v5 = new Float64Array(11);
FuzzerInjectionPoint(3);
const v6 = v5.fill(36519022);
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8(a9) {
FuzzerInjectionPoint(8);
    return v3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f7, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(11);
v5.constructor = f7;
FuzzerInjectionPoint(12);
v5.slice();
FuzzerInjectionPoint(13);