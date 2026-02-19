
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(3246);
FuzzerInjectionPoint(2);
const v5 = new Int8Array(473);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(f6, Symbol.species, { enumerable: true, value: f6 });
FuzzerInjectionPoint(7);
v5.constructor = f6;
FuzzerInjectionPoint(8);
v5.slice();
FuzzerInjectionPoint(9);