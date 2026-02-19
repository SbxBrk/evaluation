
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 extends F0 {

}
FuzzerInjectionPoint(6);
const v7 = [Map];
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    class C9 {

    }
FuzzerInjectionPoint(10);
    C9[16] = 21202n;
FuzzerInjectionPoint(11);
    function f10(a11, a12) {
FuzzerInjectionPoint(12);
        a11[16] = a11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f10(C9);
FuzzerInjectionPoint(15);
    f10(v7);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(20);
f8();