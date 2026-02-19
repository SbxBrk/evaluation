
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    function f5(a6, a7, a8) {

        function f9() {

            const v15 = {

                get g() {

                    const v13 = 3 || 6;

                    v13 || v13;

                    return 6;

                },

            };

            /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

            const v19 = {

                valueOf() {

                    this || this;

                    return a6;

                },

            };

            return v19;

        }

        ("p").search(f9);

        return a7;

    }

    const v24 = { type: "function" };

    const v25 = new Worker(f5, v24);

    v25.getMessage(v24, a2);

}

new F0();