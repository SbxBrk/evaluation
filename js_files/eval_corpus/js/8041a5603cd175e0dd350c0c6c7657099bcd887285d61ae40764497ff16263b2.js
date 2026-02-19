
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const t1 = this.Float16Array;

    const v3 = new t1();

    v3[4] = v3;

    return f0;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();