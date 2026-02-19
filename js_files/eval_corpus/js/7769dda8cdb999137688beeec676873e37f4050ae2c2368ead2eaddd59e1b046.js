
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        "message" in "d";
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v5.constructor = f6;
FuzzerInjectionPoint(8);
    const v9 = v5.constructor;
FuzzerInjectionPoint(9);
    try { v9(); } catch (e) {}
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0, f0());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);