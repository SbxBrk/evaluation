
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        /h\ud808\udf45*/mdy;

        new Int8Array(178088607);

        class C9 {

        }

        const t6 = C9.constructor;

        return t6(C9);

    }

    new Worker(f1, { type: "function" });

`;

const v17 = eval(v0);

v17.getMessage(v17, v17);