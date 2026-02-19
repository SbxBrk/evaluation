
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(64, 64, 64);
FuzzerInjectionPoint(2);
const v4 = Symbol.hasInstance;
FuzzerInjectionPoint(3);
v2[v4] = 64;
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    class C8 {

        static n(a10, a11) {
FuzzerInjectionPoint(7);
            "-5" instanceof a10;
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    try { C8.n(v2); } catch (e) {}
FuzzerInjectionPoint(11);
    return v4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(v4);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();