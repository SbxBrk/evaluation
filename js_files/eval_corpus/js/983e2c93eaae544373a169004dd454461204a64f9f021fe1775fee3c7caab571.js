
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const t1 = this.Float16Array;

    const v6 = new t1();

    v6[7];

    return a2;

}

const v8 = f0();

const v9 = f0();

%OptimizeFunctionOnNextCall(f0);

f0(f0, v8, v9);