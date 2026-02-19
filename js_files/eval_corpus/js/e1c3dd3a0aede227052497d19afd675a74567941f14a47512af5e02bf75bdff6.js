
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    function f5(a6, a7, a8) {

        function f9() {

            /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

            const v13 = {

                valueOf() {

                    /((?<a>.)\k<a>Vv?)/ug;

                    return F0;

                },

            };

            return F0;

        }

        return ("p").search(f9);

    }

    const v19 = new Worker(f5, { type: "function" });

    v19.getMessage();

}

new F0(F0, F0, F0);