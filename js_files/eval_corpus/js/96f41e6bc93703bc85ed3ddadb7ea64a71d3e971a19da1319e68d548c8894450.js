
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v5 = /h\ud808\udf45*/mdy;

        function f6() {

            ([4,-61572,9,1957989437,1073741824,128,-2]).every(a2);

            return f6;

        }

        function f10() {

            const v11 = /y/usi;

            (typeof 2.0).anchor(f6).replace(v11);

            return v0;

        }

        const v15 = f10.prototype;

        v15.constructor(v15, v15, v5, a4, f1);

        return v0;

    }

    new Worker(f1, { type: "function" });

`;

const v22 = eval(v0);

v22.getMessage(v22, eval, eval);