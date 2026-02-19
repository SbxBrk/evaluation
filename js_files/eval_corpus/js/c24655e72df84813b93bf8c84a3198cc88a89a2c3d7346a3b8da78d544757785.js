
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return 2147483649;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.toString = f7;
FuzzerInjectionPoint(7);
v6[22] = v6;
FuzzerInjectionPoint(8);
const v14 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(9);
const v15 = new Int32Array(v14);
FuzzerInjectionPoint(10);
v15.set(v6);
FuzzerInjectionPoint(11);