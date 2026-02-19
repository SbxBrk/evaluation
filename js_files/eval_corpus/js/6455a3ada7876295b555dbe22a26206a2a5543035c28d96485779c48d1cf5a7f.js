
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
        for (const v8 in a7) {
FuzzerInjectionPoint(5);
            v8.substr();
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4(f4, BigUint64Array, Int32Array);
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
FuzzerInjectionPoint(14);