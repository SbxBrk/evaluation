
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = this.Float16Array;

    const v6 = new v5();

    v6[4] = a1;

    return v5;

}

const v8 = f0(f0, f0, f0());

%OptimizeFunctionOnNextCall(f0);

f0(f0, f0, v8);