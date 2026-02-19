
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2, a3) {

    const v5 = {};

    function f6(a7, a8) {

        this.Intl.RelativeTimeFormat;

        return a8;

    }

    v5[Symbol.dispose] = f6;

    await using v13 = v5;

    return Symbol;

}

const v14 = f0(f0, f0, f0);

function f15(a16, a17, a18) {

}

v14.catch(f15);