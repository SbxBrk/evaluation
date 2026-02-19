
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(256);
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    return 1000000000000.0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(6);
v3[231] = v3;
FuzzerInjectionPoint(7);
const v13 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(8);
const v15 = new Uint8Array(v13);
FuzzerInjectionPoint(9);
v15.set(v3);
FuzzerInjectionPoint(10);