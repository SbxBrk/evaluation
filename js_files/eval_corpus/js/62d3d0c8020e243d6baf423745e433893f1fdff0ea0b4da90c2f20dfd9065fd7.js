
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(473);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return Int8Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(f4, Symbol.species, { enumerable: true, value: Uint16Array });
FuzzerInjectionPoint(6);
v3.constructor = f4;
FuzzerInjectionPoint(7);
v3.slice();
FuzzerInjectionPoint(8);