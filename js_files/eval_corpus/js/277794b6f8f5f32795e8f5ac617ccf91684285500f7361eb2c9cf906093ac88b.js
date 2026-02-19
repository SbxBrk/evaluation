
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];

function f2(a3, a4) {

}

function* f5(a6, a7, a8) {

    const v9 = {};

    try {

        f5(a7, v9, v9);

    } catch(e11) {

    }

    const v15 = new Uint8ClampedArray(4096);

    v15.indexOf(1281337352);

    try {

    } catch(e17) {

    }

    using v18 = v9;

    yield* a8;

}

f5(f5, f5(f5, f5, f5), f5);

function F21(a23, a24, a25) {

    if (!new.target) { throw 'must be called with new'; }

}

%OptimizeFunctionOnNextCall(f5);

f5(f5, f5, f5);