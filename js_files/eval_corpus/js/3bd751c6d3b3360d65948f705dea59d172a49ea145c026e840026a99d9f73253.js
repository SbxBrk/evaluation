
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int8Array(237);
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(1622, { maxByteLength: 2524 });
FuzzerInjectionPoint(4);
    const v10 = new Uint32Array(v9);
FuzzerInjectionPoint(5);
    return v10;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f5[Symbol.species] = f5;
FuzzerInjectionPoint(8);
v4.constructor = f5;
FuzzerInjectionPoint(9);
v4.slice();
FuzzerInjectionPoint(10);