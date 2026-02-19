
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1() {

        const t2 = d8.test.FastCAPI;

        const v5 = new t2();

        v5.clamp_compare_u32();

        return f1;

    }

    %OptimizeFunctionOnNextCall(f1);

    return f1();

}

f0();

f0();