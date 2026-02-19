
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = new Uint8ClampedArray(128);

    const v9 = constructor().Float16Array;

    new v9(v6);

    const v11 = new v9(v9);

    return v11[1];

}

f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();