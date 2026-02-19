
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v7 = new Uint8Array(v6);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return 268435441;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(f8, Symbol.species, { writable: true, configurable: true, value: Float64Array });
FuzzerInjectionPoint(7);
v7.constructor = f8;
FuzzerInjectionPoint(8);
v7.slice();
FuzzerInjectionPoint(9);