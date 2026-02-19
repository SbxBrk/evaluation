
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(237, { maxByteLength: 1247228538 });
FuzzerInjectionPoint(2);
const v7 = new Uint32Array(v5);
FuzzerInjectionPoint(3);
function f8(a9) {
FuzzerInjectionPoint(4);
    return a9;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f8[Symbol.species] = Uint8ClampedArray;
FuzzerInjectionPoint(7);
v7.constructor = f8;
FuzzerInjectionPoint(8);
v7.slice();
FuzzerInjectionPoint(9);