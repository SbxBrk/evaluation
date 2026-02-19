
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = a1?.__lookupGetter__;
FuzzerInjectionPoint(3);
    try { v2(v2); } catch (e) {}
FuzzerInjectionPoint(4);
    const v4 = [];
FuzzerInjectionPoint(5);
    v4[1];
FuzzerInjectionPoint(6);
    const v6 = [v4];
FuzzerInjectionPoint(7);
    function f7() {
FuzzerInjectionPoint(8);
        Math.cbrt(f7);
FuzzerInjectionPoint(9);
        return f7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f7.length;
FuzzerInjectionPoint(12);
    v6.length %= ("boolean").length;
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0(f0));
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);