
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        function f6(a7, a8, a9) {

            this.d8.profiler.setOnProfileEndListener(a8);

            return f1;

        }

        f6(f6, BigUint64Array);

        return f1;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage(eval, eval);