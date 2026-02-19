
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(159, { maxByteLength: 536870889 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return -9223372036854775807;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.valueOf = f7;
FuzzerInjectionPoint(7);
v6[13] = v6;
FuzzerInjectionPoint(8);