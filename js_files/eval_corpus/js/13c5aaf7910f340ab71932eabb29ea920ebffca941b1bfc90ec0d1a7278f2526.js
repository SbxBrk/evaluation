
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a3 >>> a3;
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C8 {

        constructor(a10, a11) {
FuzzerInjectionPoint(8);
            f5(a1, f0);
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    const v13 = {};
FuzzerInjectionPoint(12);
    function f14(a15, a16) {
FuzzerInjectionPoint(13);
        return v13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v17 = f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v17, f0, f0);