
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = f0.a;
FuzzerInjectionPoint(3);
    let v2 = v1 ^ v1;
FuzzerInjectionPoint(4);
    v2++;
FuzzerInjectionPoint(5);
    const v4 = v2 / v2;
FuzzerInjectionPoint(6);
    const v5 = v4 >>> v4;
FuzzerInjectionPoint(7);
    function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f6(v5);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);