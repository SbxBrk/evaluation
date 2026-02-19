
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3) {
FuzzerInjectionPoint(2);
    Int32Array--;
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f1(Int32Array, Int32Array);
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
        v5.return();
FuzzerInjectionPoint(9);
    } catch(e10) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Int32Array.toString = f6;
FuzzerInjectionPoint(14);
new Int32Array(v5);
FuzzerInjectionPoint(15);