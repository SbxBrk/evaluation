
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3, a4) {

    const v6 = {};

    function f7(a8, a9) {

        this.Intl.RelativeTimeFormat;

        return Symbol;

    }

    v6[Symbol.dispose] = f7;

    await using v14 = v6;

    const t8 = 4294967296;

    t8();

    return v14;

}

const v16 = f1(4294967296, 4294967296, f1);

function f17(a18, a19, a20) {

    return f1;

}

v16.catch(f17);