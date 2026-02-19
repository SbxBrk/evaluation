
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5() {
FuzzerInjectionPoint(2);
    const v8 = new BigUint64Array(3188, -65536, 3188);
FuzzerInjectionPoint(3);
    class C10 extends v8.constructor {

        [v8];

    }
FuzzerInjectionPoint(6);
    return C10;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5();
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();