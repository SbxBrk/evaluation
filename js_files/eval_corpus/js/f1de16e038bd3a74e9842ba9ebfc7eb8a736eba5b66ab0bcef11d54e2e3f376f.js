
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    const v5 = 9007199254740990 >>> (-1.0)[1];
FuzzerInjectionPoint(3);
    class C6 {

    }
FuzzerInjectionPoint(5);
    C6.bind(f3, v5, v5, -1.0);
FuzzerInjectionPoint(6);
    Date * v5;
FuzzerInjectionPoint(7);
    return C6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();