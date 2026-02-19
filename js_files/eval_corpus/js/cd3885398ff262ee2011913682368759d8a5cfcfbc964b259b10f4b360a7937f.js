
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    function f5(a6) {
FuzzerInjectionPoint(5);
        return a6 / a6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f5(10);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
C0[Symbol.iterator] = f1;
FuzzerInjectionPoint(10);
function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(11);
    return C0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v16 = f11();
FuzzerInjectionPoint(14);
function f17() {
FuzzerInjectionPoint(15);
    try { Math.exp(-5.918996314904348, ...v16, ...Math); } catch (e) {}
FuzzerInjectionPoint(16);
    return C0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f17();
FuzzerInjectionPoint(19);
f17();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(21);
f17();