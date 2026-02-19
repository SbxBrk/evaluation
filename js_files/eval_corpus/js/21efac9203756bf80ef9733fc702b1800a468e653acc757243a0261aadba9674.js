
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return this.externalizeString("P6uXZ");

}

const v7 = f0(f0, f0, f0);

const v8 = f0(f0, f0, v7);

%OptimizeFunctionOnNextCall(f0);

f0(v8, v7, v7);