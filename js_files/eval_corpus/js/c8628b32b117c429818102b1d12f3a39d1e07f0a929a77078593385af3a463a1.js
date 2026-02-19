
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /abc?/musg;

    const v5 = /ab\b\d\bcd/mvsgi;

    function f6(a7, a8) {

        a7.e = a7;

        const v9 = a7.flags;

        const v10 = { 105: a7 };

        const v11 = v10[105];

        const t8 = v11.constructor;

        const v13 = t8(v10, v9);

        function F14(a16, a17, a18) {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v19 = F14.toString();

        try { v19.replaceAll(v13); } catch (e) {}

        return v11;

    }

    f6(v4.__proto__);

    f6(v5);

    return a2;

}

const v26 = { type: "function" };

const v27 = new Worker(f0, v26);

v27.getMessage(v27, v26);