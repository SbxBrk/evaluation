
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends Date {

        constructor(a4, a5) {
FuzzerInjectionPoint(4);
            return 647512162n;
FuzzerInjectionPoint(5);
        }

        static {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                new this();
FuzzerInjectionPoint(9);
            } catch(e9) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();