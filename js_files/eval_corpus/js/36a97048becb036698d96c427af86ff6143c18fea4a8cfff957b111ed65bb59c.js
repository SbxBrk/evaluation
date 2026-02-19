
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
    [false,false,false];
FuzzerInjectionPoint(6);
    const v7 = Symbol.hasInstance;
FuzzerInjectionPoint(7);
    C3[v7].call(3, v0);
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();