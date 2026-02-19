
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(128);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v7 = new SharedArrayBuffer(256);
FuzzerInjectionPoint(4);
    const v9 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(5);
    return v9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3[Symbol.species] = f3;
FuzzerInjectionPoint(8);
v2.constructor = f3;
FuzzerInjectionPoint(9);
v2.slice();
FuzzerInjectionPoint(10);