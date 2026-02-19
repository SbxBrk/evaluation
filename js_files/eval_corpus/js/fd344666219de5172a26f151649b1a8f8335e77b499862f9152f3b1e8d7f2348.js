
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
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    function f12(a13) {
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f12.g = f12;
FuzzerInjectionPoint(13);
    return a1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v14 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
const v15 = f0(f0, f0, v14);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(f0, v14, v15);