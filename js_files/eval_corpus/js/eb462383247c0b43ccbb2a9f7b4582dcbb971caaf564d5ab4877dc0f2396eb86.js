
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

class C1 extends f0 {

}

function f2(a3, a4, a5) {

    const v8 = d8.test.FastCAPI;

    const v9 = new v8();

    v9.add_all_no_options(f2, a3, a3, v8, v8, v9);

    return a5;

}

f2(f2(), C1, f0);

%OptimizeFunctionOnNextCall(f2);

f2();