
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    function f5(a6, a7, a8) {

        function f9() {

            /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

            /xyz{1,}^xxx$/vgy;

            const v14 = {

                valueOf() {

                    this || this;

                    return a8;

                },

            };

            return F0;

        }

        ("p").search(f9);

        return this;

    }

    const v20 = new Worker(f5, { type: "function" });

    v20.getMessage();

}

new F0(F0, F0, F0);