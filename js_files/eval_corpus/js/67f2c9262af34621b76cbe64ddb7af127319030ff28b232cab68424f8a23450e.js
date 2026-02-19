
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a3 >>> a3;
FuzzerInjectionPoint(3);
    const v6 = new Set();
FuzzerInjectionPoint(4);
    const t3 = {};
FuzzerInjectionPoint(5);
    t3.e = v4;
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
        const v13 = { ...v6 };
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);