
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(237);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v8 = new SharedArrayBuffer(1622, { maxByteLength: 2524 });
FuzzerInjectionPoint(4);
    const v10 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(5);
    return v10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4[Symbol.species] = f4;
FuzzerInjectionPoint(8);
v3.constructor = f4;
FuzzerInjectionPoint(9);
v3.slice();
FuzzerInjectionPoint(10);