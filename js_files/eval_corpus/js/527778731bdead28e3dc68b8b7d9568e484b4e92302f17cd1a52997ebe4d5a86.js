
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();

const v3 = v2.DisposableStack;

const v4 = new v3();

function f5(a6, a7, a8) {

    const v9 = {};

    let v10;

    try { v10 = v9(undefined, v4); } catch (e) {}

    return v10;

}

const v11 = f5(v4, f5, constructor);

f5(v4, v2, constructor);

%OptimizeFunctionOnNextCall(f5);

f5(v11, v3, v2);