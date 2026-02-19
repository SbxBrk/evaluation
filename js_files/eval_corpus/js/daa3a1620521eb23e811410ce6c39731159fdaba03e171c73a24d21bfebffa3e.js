
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function F1(a3, a4, a5) {

        if (!new.target) { throw 'must be called with new'; }

        function f6(a7, a8, a9) {

            function f10() {

                function f12() {

                    return "Y2";

                }

                new Date(-1024);

                const v16 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

                const v19 = {

                    valueOf() {

                        this || this;

                        return v16;

                    },

                };

                return a8;

            }

            ("p").search(f10);

            return a3;

        }

        const v25 = new Worker(f6, { type: "function" });

        v25.getMessage();

    }

    new F1();

    return f0;

}

f0();