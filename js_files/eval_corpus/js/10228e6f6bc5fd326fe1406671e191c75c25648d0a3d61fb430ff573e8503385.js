
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function F1(a3, a4, a5) {

        if (!new.target) { throw 'must be called with new'; }

        function f6(a7, a8, a9) {

            function f10() {

                const v11 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

                const v12 = /xyz{1,}^xxx$/vgy;

                const v15 = {

                    valueOf() {

                        this || this;

                        return v11;

                    },

                };

                return v12;

            }

            ("p").search(f10);

            return "p";

        }

        const v21 = new Worker(f6, { type: "function" });

        v21.getMessage();

    }

    const v23 = new F1();

    return v23;

}

f0();