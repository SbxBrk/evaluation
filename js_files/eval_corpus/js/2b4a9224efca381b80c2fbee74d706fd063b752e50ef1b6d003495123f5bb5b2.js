
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;

const v1 = /ab\b\d\bcd/mvsgi;

function f2(a3, a4) {

    a3.e = a3;

    const v5 = a3.flags;

    const v6 = { 105: a3 };

    const t6 = v6[105].constructor;

    const v9 = t6(v6, v5);

    function F10(a12, a13, a14) {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v15 = F10.toString();

    try { v15.replaceAll(v9); } catch (e) {}

    return v0;

}

f2(v0.__proto__);

f2(v1);