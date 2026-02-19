
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return -4294967295;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(41, { maxByteLength: 3270 });
FuzzerInjectionPoint(5);
const v8 = new Uint32Array(v6);
FuzzerInjectionPoint(6);
v8.valueOf = f0;
FuzzerInjectionPoint(7);
v8[8] = v8;
FuzzerInjectionPoint(8);