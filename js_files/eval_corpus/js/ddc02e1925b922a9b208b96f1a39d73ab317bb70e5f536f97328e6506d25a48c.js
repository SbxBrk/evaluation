
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(473, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return Int8Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(f8, Symbol.species, { enumerable: true, value: Uint16Array });
FuzzerInjectionPoint(7);
v7.constructor = f8;
FuzzerInjectionPoint(8);
v7.slice();
FuzzerInjectionPoint(9);