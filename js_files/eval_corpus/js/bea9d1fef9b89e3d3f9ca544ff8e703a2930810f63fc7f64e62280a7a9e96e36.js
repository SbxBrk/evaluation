
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3, a4) {

    function f5(a6) {

        const v10 = d8.test;

        const v11 = v10.FastCAPI;

        C0.__proto__;

        const v13 = new v11();

        v13.enforce_range_compare_u32(0, 512);

        return v10;

    }

    %OptimizeFunctionOnNextCall(f5);

    f5();

    return f5;

}

f1();

f1();