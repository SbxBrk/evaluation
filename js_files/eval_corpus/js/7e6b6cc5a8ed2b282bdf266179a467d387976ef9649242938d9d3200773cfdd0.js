
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = Math.log10(C0);
FuzzerInjectionPoint(4);
const v3 = [5.0];
FuzzerInjectionPoint(5);
const v5 = [-1000000.0];
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    a9 - a9;
FuzzerInjectionPoint(8);
    try { a8(); } catch (e) {}
FuzzerInjectionPoint(9);
    -a9;
FuzzerInjectionPoint(10);
    return a8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(f6, C0, v2);
FuzzerInjectionPoint(13);
const v14 = f6(v3, v5, -4);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(15);
f6(v3, v2, v14);