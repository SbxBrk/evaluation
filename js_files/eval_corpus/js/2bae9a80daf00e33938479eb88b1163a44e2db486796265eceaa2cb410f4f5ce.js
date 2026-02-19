
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    p(a2) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
class C4 {

}
FuzzerInjectionPoint(7);
const v5 = new BigUint64Array();
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    function f7(a8) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v10 = !v5.length;
FuzzerInjectionPoint(12);
    return v10 || v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
f6();