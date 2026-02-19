
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [1,10,-9223372036854775808,512,3];
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3.constructor = f4;
FuzzerInjectionPoint(6);
v3.splice(-4096, 128, Date);
FuzzerInjectionPoint(7);
gc();
FuzzerInjectionPoint(8);