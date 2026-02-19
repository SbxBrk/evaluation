
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    const v1 = /U\ud808\udf45*Nq/mugiy;

    function F2(a4, a5) {

        if (!new.target) { throw 'must be called with new'; }

        function f6() {

            const v7 = f6.toLocaleString(v0, v1, this, v1);

            const v8 = /Q0k/dvsgi;

            const v9 = /xyz{1,}^xxx$/vgy;

            function f10() {

                return v7;

            }

            Object.defineProperty(v9, "toString", { enumerable: true, value: f10 });

            return v7.replace(v8, v9);

        }

        f6();

    }

    new F2(F2, v0);

`;

eval(v0);