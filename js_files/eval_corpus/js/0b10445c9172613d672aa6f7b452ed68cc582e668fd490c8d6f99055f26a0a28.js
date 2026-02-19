
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    class C6 {

        static n(a8, a9) {
FuzzerInjectionPoint(5);
            a8[Symbol.hasInstance] = Date;
FuzzerInjectionPoint(6);
            "-5" instanceof a8;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    C6.n(v2);
FuzzerInjectionPoint(10);
    return C6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3(f3);
FuzzerInjectionPoint(13);
f3(Int32Array);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(15);
f3(f3);