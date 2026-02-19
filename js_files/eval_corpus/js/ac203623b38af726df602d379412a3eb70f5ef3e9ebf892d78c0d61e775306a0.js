
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    const v4 = new Float32Array(49);

    return v4;

}

const v6 = new F0();

function f9(a10, a11, a12) {

    try {

        f9(BigUint64Array, "eiUv", v6);

    } catch(e14) {

    }

    for (const v15 in a12) {

    }

}

f9();