
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        class C8 {

        }
FuzzerInjectionPoint(5);
        `bigint${Math}b${C8}boolean`;
FuzzerInjectionPoint(6);
        return C8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    return f4;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f0();
FuzzerInjectionPoint(13);
f0(v13, f0, v13);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();