
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(3);
    const v4 = v3 ^ v3;
FuzzerInjectionPoint(4);
    const v5 = v4 / v4;
FuzzerInjectionPoint(5);
    const v6 = v5 >>> v5;
FuzzerInjectionPoint(6);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
        return a8 > a8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v13 = f7.call();
FuzzerInjectionPoint(11);
    f7(v6);
FuzzerInjectionPoint(12);
    return v13;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);