
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        const v9 = d8.test;

        const t3 = v9.FastCAPI;

        const v11 = new t3();

        v11.enforce_range_compare_u32(0, 512);

        return v9;

    }

    %OptimizeFunctionOnNextCall(f4);

    f4();

    return f0;

}

f0();

f0();