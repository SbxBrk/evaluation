
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        function f5(a6) {
FuzzerInjectionPoint(4);
            const v7 = {};
FuzzerInjectionPoint(5);
            v7[65536] = Uint32Array;
FuzzerInjectionPoint(6);
            v7[65536] = v7;
FuzzerInjectionPoint(7);
            return a3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f5();
FuzzerInjectionPoint(10);
        f5();
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
        f5();
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C0(C0, C0);