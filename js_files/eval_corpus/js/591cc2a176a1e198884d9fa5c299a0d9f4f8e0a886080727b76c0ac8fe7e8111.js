
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

        static {
FuzzerInjectionPoint(4);
            function f4() {
FuzzerInjectionPoint(5);
                return this;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            function f5(a6) {
FuzzerInjectionPoint(8);
                return f0;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(11);
            const v8 = {};
FuzzerInjectionPoint(12);
            v8.g = v8;
FuzzerInjectionPoint(13);
            v8.g = v8;
FuzzerInjectionPoint(14);
            Object.defineProperty(this, -2, { enumerable: true, get: f4, set: f5 });
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();