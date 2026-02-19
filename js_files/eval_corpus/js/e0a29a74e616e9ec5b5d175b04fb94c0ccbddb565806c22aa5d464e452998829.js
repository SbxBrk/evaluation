
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10; i6 < i7;) {

        const v13 = /Z()D{z}?/mdi;

        using v15 = {};

        yield v13;

    }

    return a1;

}

const v17 = f0();

try { v17.toArray(f0, v17, v17); } catch (e) {}

%OptimizeMaglevOnNextCall(f0);

f0();