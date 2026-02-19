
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
                return f4;
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            function f5(a6) {
FuzzerInjectionPoint(8);
                return f0;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            const v7 = {};
FuzzerInjectionPoint(11);
            v7.g = v7;
FuzzerInjectionPoint(12);
            v7.g = a1;
FuzzerInjectionPoint(13);
            v7.g = v7;
FuzzerInjectionPoint(14);
            v7.g = v7;
FuzzerInjectionPoint(15);
            Object.defineProperty(this, -2, { enumerable: true, get: f4, set: f5 });
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    return C2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v8 = f0(f0);
FuzzerInjectionPoint(21);
f0(f0);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0(v8);