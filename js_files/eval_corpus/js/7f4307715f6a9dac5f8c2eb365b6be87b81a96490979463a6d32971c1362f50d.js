
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(3499, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return 419;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7.valueOf = f8;
FuzzerInjectionPoint(7);
v7[235] = v7;
FuzzerInjectionPoint(8);