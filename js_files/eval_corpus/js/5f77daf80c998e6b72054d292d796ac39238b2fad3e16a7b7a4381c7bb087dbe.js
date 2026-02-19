
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a1 >>> a1;
FuzzerInjectionPoint(3);
    try { v4(); } catch (e) {}
FuzzerInjectionPoint(4);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
        const v11 = {};
FuzzerInjectionPoint(6);
        `bigint${v11.constructor}-2${v11}x4Mx${4294967296}Osvx`;
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f7();
FuzzerInjectionPoint(10);
    f7();
FuzzerInjectionPoint(11);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0(), f0, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);