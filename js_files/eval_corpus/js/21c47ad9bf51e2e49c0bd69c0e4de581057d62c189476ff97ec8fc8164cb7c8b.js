
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f4(a5, a6, a7) {

    try {

        const t5 = f4(BigUint64Array, "eiUv", F0);

        t5[255] = a7;

    } catch(e9) {

    }

    for (const v10 in a7) {

    }

    return a7;

}

f4();