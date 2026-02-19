
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends Date {

        constructor(a4, a5) {
FuzzerInjectionPoint(4);
            return C2;
FuzzerInjectionPoint(5);
        }

        static {
FuzzerInjectionPoint(7);
            new this(this, Date, f0, C2, f0);
FuzzerInjectionPoint(8);
            new this();
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
%PrepareFunctionForOptimization(f0());
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();