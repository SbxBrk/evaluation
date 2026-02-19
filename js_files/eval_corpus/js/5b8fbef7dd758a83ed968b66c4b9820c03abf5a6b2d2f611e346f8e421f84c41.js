
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f2(a3, a4, a5) {

        const t4 = d8.test.FastCAPI;

        const v9 = new t4();

        try { v9.pass_pointer(C0); } catch (e) {}

        return f2;

    }

    %OptimizeFunctionOnNextCall(f2);

    f2();

    return C0;

}

f1();

f1();