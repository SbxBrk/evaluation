
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = v1.length;
FuzzerInjectionPoint(4);
    class C4 {

        p(a6, a7, a8) {
FuzzerInjectionPoint(6);
            return C4;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    function f9(a10, a11) {
FuzzerInjectionPoint(10);
        return { b: C4 };
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    v3 || v3;
FuzzerInjectionPoint(13);
    return BigUint64Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();