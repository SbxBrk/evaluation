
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
        } catch(e4) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
function f5() {
FuzzerInjectionPoint(10);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(11);
        new C0(v6);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(18);
f5();