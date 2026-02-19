
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

        static {
FuzzerInjectionPoint(4);
            Object.defineProperty(this, "e", { writable: true, configurable: true, enumerable: true, value: C2 });
FuzzerInjectionPoint(5);
            this.e = this;
FuzzerInjectionPoint(6);
            eval();
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();