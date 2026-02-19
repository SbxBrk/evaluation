
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v2 = new t0();

function f3(a4, a5, a6) {

    let v7;

    try { v7 = a4(); } catch (e) {}

    v2[1523054722];

    return v7;

}

f3(f3);

%OptimizeFunctionOnNextCall(f3);

f3();