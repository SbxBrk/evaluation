
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(256);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return -9007199254740991;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3.valueOf = f4;
FuzzerInjectionPoint(6);
v3[231] = v3;
FuzzerInjectionPoint(7);
const v9 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(8);
const v11 = new Uint8Array(v9);
FuzzerInjectionPoint(9);
v11.set(v3);
FuzzerInjectionPoint(10);