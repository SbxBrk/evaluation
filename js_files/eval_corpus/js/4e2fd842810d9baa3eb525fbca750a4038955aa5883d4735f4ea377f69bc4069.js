
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1(a2, a3, a4) {

        const t2 = d8.test.FastCAPI;

        const v9 = new t2();

        let v10;

        try { v10 = v9.pass_pointer(Set); } catch (e) {}

        return v10;

    }

    %OptimizeFunctionOnNextCall(f1);

    f1(f0, f1, f0);

    return f0;

}

f0();

f0();