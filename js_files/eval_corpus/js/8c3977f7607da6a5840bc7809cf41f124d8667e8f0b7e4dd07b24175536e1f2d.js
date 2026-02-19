
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 9007199254740992;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(5);
const v8 = new Float64Array(v6);
FuzzerInjectionPoint(6);
v8.toString = f1;
FuzzerInjectionPoint(7);
v8[235] = v8;
FuzzerInjectionPoint(8);
new Int32Array(v8);
FuzzerInjectionPoint(9);