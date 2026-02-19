
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {

    if (!new.target) { throw 'must be called with new'; }

}

const v9 = {

    [undefined](a6, a7) {

        try { this.undefined(F0, a7); } catch (e) {}
FuzzerInjectionPoint(7);
    },

};

v9.undefined();

function f11(a12, a13) {

    const v14 = { ...v9, __proto__: a13 };

    v14.undefined();

    v14.undefined();

}

f11(10, v9);

f11();