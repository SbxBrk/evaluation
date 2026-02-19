
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1() {

        const v3 = d8.test;

        const t3 = v3.FastCAPI;

        const v5 = new t3();

        v5.clamp_compare_u32(v3, f1, f1);

        return f1;

    }

    %OptimizeFunctionOnNextCall(f1);

    f1();

    return f0;

}

f0();

f0();