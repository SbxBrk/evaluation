
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const t1 = this.Float16Array;

    const v6 = new t1();

    const v7 = v6.entries(f0, a2, f0);

    v7.next(v7, a2);

    return f0;

}

const v9 = f0(f0, f0, f0);

f0(f0, v9, v9);

%OptimizeFunctionOnNextCall(f0);

f0(v9, v9, f0);