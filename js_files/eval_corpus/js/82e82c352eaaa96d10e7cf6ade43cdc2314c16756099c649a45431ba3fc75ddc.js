
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        const v5 = /wP\u{12345}\u{23456}/vsgi;

        const v6 = /abc?/musg;

        function f7(a8, a9) {

            a8.e = a8;

            const v10 = a8.flags;

            const v11 = { 105: a8 };

            const t8 = v11[105].constructor;

            const v14 = t8(v11, v10);

            function F15(a17, a18, a19) {

                if (!new.target) { throw 'must be called with new'; }

            }

            const v20 = F15.toString();

            try { v20.replaceAll(v14); } catch (e) {}

            return F15;

        }

        f7(v6.__proto__);

        f7(v5);

    `;

    eval(v4);

    return a2;

}

const v30 = new Worker(f0, { type: "function" });

v30.getMessage();