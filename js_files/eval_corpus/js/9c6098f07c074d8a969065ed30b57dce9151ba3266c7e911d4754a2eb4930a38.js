
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = constructor(f0, constructor, f0).Float16Array;

    const v7 = new v6(v6);

    const v8 = v7[1];

    const v9 = { apply: f0 };

    return v8;

}

const v10 = f0();

f0(v10, v10, f0);

%OptimizeFunctionOnNextCall(f0);

f0();