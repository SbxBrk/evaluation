
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new BigInt64Array(128);
FuzzerInjectionPoint(2);
const v4 = v3[7];
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    v4.toString(a6);
FuzzerInjectionPoint(5);
    return a7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Int8Array.valueOf = f5;
FuzzerInjectionPoint(8);
536870887 % Int8Array;
FuzzerInjectionPoint(9);