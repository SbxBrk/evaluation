
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /wP\u{12345}\u{23456}/vsgi;

        const v6 = /abc?/musg;

        const v7 = v6.flags;

        const v8 = { 105: v6 };

        const t6 = v8[105].constructor;

        const v11 = t6(v8, v7);

        function F12(a14, a15, a16) {

            if (!new.target) { throw 'must be called with new'; }

        }

        F12.toString(a2).replaceAll(v11);

    `;

    eval(v4);

    return a2;

}

const v24 = new Worker(f0, { type: "function" });

v24.getMessage("function", f0, v24, v24, "function");