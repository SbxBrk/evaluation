
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(4);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
            v4[v5] ^= v5;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f1(f0, f1);
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);