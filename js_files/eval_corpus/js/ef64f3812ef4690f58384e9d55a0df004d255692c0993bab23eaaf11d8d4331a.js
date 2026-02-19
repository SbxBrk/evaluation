
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 2147483649;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(16, { maxByteLength: 512 });
FuzzerInjectionPoint(5);
const v8 = new Float64Array(v6);
FuzzerInjectionPoint(6);
v8.valueOf = f1;
FuzzerInjectionPoint(7);
v8[0] = v8;
FuzzerInjectionPoint(8);
new Uint8Array(v8);
FuzzerInjectionPoint(9);