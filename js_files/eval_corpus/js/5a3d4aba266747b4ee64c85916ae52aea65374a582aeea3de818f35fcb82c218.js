
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(3);
    const v4 = v3 !== v3;
FuzzerInjectionPoint(4);
    const v5 = v4 ^ v3;
FuzzerInjectionPoint(5);
    const v6 = v5 / v5;
FuzzerInjectionPoint(6);
    const v7 = v6 >>> v6;
FuzzerInjectionPoint(7);
    function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
        return v4;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f8(v7);
FuzzerInjectionPoint(12);
    return -4294967295;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);