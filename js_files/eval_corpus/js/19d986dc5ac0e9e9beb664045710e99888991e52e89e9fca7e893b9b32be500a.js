
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    function f2(a3, a4, a5) {

        const t2 = d8.test.FastCAPI;

        const v9 = new t2();

        try { v9.pass_pointer(29); } catch (e) {}

        return f2;

    }

    %OptimizeFunctionOnNextCall(f2);

    f2(29, f2, f1);

    return f2;

}

f1();

f1();