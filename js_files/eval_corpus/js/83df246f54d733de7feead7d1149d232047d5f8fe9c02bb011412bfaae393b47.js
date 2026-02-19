
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v3 = new SharedArrayBuffer(512);

    const v5 = new DataView(v3);

    v5.getFloat16();

    return f0;

}

f0();

const v8 = f0();

%OptimizeFunctionOnNextCall(v8);

v8();