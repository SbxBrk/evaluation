
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v5 = /h\ud808\udf45*/dvsgy;

        function f6() {

            return f1;

        }

        function f7() {

            const v8 = /a*b|c/iy;

            (typeof f1).anchor(f6).replace(v8);

            return v0;

        }

        f7.prototype.constructor();

        return v5;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();