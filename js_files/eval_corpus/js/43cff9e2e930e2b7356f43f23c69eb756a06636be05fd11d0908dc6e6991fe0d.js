
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 2.2250738585072014e-308;
FuzzerInjectionPoint(3);
    v1--;
FuzzerInjectionPoint(4);
    const v5 = d8.test;
FuzzerInjectionPoint(5);
    const t4 = v5.FastCAPI;
FuzzerInjectionPoint(6);
    const v7 = new t4();
FuzzerInjectionPoint(7);
    v7.sum_uint64_as_number(129, v1);
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(11);