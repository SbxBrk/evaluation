
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /wP\u{12345}\u{23456}/vsgi;

        const v6 = /abc?/musg;

        const v7 = v6.flags;

        const t5 = ({ 105: v6 })[105].constructor;

        t5(v4, v7);

    `;

    eval(v4);

    return a3;

}

const v17 = new Worker(f0, { type: "function" });

v17.getMessage();