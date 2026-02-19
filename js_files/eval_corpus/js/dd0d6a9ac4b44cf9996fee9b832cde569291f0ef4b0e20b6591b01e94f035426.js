
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(127);
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(127, { maxByteLength: 2147483649 });
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f8, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(8);
v2.constructor = f8;
FuzzerInjectionPoint(9);
v2.slice();
FuzzerInjectionPoint(10);