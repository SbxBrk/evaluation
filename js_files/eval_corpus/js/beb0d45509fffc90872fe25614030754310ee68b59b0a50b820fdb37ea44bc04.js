
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        const v7 = Array(122);

        const v8 = /wP\u{12345}\u{23456}/vsgi;

        const v9 = v8.flags;

        const v10 = { __proto__: v7, 105: v8 };

        const t6 = v10[105].constructor;

        const v13 = t6(v10, v9);

        function F14(a16, a17, a18) {

            if (!new.target) { throw 'must be called with new'; }

        }

        F14.toString(f0, v4, a3).replaceAll(v13);

    `;

    return eval(v4);

}

const v26 = new Worker(f0, { type: "function" });

v26.getMessage();