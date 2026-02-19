
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v5 = /W/dsgi;

        const v6 = { __proto__: v5 };

        new Int8Array(178088607);

        const t5 = v6.constructor;

        return t5();

    }

    new Worker(f1, { type: "function" });

`;

const v17 = eval(v0);

v17.getMessage(v17);