
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(128);
FuzzerInjectionPoint(2);
const v5 = new Uint8ClampedArray(11);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return Uint8ClampedArray;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f6, Symbol.species, { enumerable: true, value: f7 });
FuzzerInjectionPoint(10);
v5.constructor = f6;
FuzzerInjectionPoint(11);
v5.slice();
FuzzerInjectionPoint(12);