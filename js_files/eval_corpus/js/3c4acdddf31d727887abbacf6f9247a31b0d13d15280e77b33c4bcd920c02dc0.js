
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a1 ?? a1;
FuzzerInjectionPoint(3);
    a2 ?? a2;
FuzzerInjectionPoint(4);
    v4 ?? a3;
FuzzerInjectionPoint(5);
    a1 ?? a1;
FuzzerInjectionPoint(6);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(7);
        const v12 = {};
FuzzerInjectionPoint(8);
        `bigint${v12}-2${v12}x4Mx`;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f8();
FuzzerInjectionPoint(11);
    f8();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);