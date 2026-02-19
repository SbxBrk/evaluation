
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483649,1547732487,-38711];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    C3[Symbol.hasInstance].call(3, v0);
FuzzerInjectionPoint(6);
    return 3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();