
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0.d = v0;
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    class C2 {

    }
FuzzerInjectionPoint(6);
    function f3(a4, a5) {
FuzzerInjectionPoint(7);
        a4.d = a4;
FuzzerInjectionPoint(8);
        a4[16] = a4;
FuzzerInjectionPoint(9);
        return C2;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f3(C2);
FuzzerInjectionPoint(12);
    f3(v0);
FuzzerInjectionPoint(13);
    return C2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();