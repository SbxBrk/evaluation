
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return 9007199254740991;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7.toString = f8;
FuzzerInjectionPoint(7);
v7[22] = v7;
FuzzerInjectionPoint(8);
const v14 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(9);
const v15 = new Int32Array(v14);
FuzzerInjectionPoint(10);
v15.set(v7);
FuzzerInjectionPoint(11);