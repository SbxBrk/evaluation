
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        const t2 = d8.test.FastCAPI;

        const v10 = new t2();

        try { v10.sum_int64_as_bigint(8n, v10); } catch (e) {}

        return f0;

    }

    %OptimizeFunctionOnNextCall(f4);

    f4(f0);

    return f0;

}

f0(f0, f0, f0);

f0(f0, f0, f0);