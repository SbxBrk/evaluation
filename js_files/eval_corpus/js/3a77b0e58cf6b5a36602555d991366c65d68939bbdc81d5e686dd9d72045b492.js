
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(256, { maxByteLength: 3709 });
FuzzerInjectionPoint(2);
const v8 = new Uint16Array(v6);
FuzzerInjectionPoint(3);
function f9(a10, a11) {
FuzzerInjectionPoint(4);
    return f9;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f9[Symbol.species] = Uint8ClampedArray;
FuzzerInjectionPoint(7);
v8.constructor = f9;
FuzzerInjectionPoint(8);
v8.slice();
FuzzerInjectionPoint(9);