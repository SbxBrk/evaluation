
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 >>> a3;
FuzzerInjectionPoint(3);
    const v6 = new Set();
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    v7.e = v4;
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
        ({ ...v6 })[v7];
FuzzerInjectionPoint(8);
        return a11;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v15 = f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0, f0, v15);
FuzzerInjectionPoint(16);