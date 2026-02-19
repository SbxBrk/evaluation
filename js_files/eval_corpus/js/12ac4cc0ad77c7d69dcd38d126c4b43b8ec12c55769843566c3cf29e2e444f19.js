
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v5 = /C(?=)/mudi;

        function f6(a7) {

            v5.test();

            return a4;

        }

        f6();

        f6();

        return a2;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();