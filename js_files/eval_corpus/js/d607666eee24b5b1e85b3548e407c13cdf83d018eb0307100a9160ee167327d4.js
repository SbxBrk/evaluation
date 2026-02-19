
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            const t3 = d8.test.FastCAPI;
FuzzerInjectionPoint(5);
            const v10 = new t3();
FuzzerInjectionPoint(6);
            v10.fast_attribute = 4294967296;
FuzzerInjectionPoint(7);
        } catch(e11) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
    f4(f0);
FuzzerInjectionPoint(13);
    return a2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0(f0, v13, v13);
FuzzerInjectionPoint(17);