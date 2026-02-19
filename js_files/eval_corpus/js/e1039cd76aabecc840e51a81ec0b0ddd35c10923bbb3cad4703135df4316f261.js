
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Map];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    function f4(a5, a6) {
FuzzerInjectionPoint(6);
        a5[16] = a5;
FuzzerInjectionPoint(7);
        return Map;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4(C3);
FuzzerInjectionPoint(10);
    f4(v1);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();