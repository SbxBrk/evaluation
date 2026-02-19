
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = constructor(constructor, a2, constructor, constructor, a3);

    eval();

    const v8 = v5.Float16Array;

    const v9 = new v8(v8);

    const v10 = v9[1];

    const v11 = { apply: f0 };

    return v10;

}

const v12 = f0(f0, f0, f0);

const v13 = f0();

%OptimizeFunctionOnNextCall(f0);

f0(v12, v13, f0);