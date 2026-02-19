
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends WeakSet {

        static {
FuzzerInjectionPoint(4);
            function f5(a6) {
FuzzerInjectionPoint(5);
                arguments.b = arguments;
FuzzerInjectionPoint(6);
                return -2147483647;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f5(-2147483647);
FuzzerInjectionPoint(9);
            f5();
FuzzerInjectionPoint(10);
            f5(f5);
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    return WeakSet;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();