
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            super.o();
FuzzerInjectionPoint(5);
            super.b;
FuzzerInjectionPoint(6);
        } catch(e5) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
function f6() {
FuzzerInjectionPoint(11);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(12);
        new C0(f6);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return C0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(19);
f6();