
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v3 = constructor().Float16Array;

    const v8 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

    const v9 = new v3(v8);

    v9[0] = v9;

    return f0;

}

const v10 = f0();

v10();

%OptimizeFunctionOnNextCall(f0);

v10();