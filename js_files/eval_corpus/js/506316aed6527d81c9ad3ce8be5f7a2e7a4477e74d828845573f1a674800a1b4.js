
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return 1073741824;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.toString = f7;
FuzzerInjectionPoint(7);
v6[461] = v6;
FuzzerInjectionPoint(8);