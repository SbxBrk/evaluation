
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const t1 = this.Float16Array;

    const v4 = new t1();

    return v4[2];

}

f0();

const v7 = f0();

%OptimizeFunctionOnNextCall(f0);

f0(v7);