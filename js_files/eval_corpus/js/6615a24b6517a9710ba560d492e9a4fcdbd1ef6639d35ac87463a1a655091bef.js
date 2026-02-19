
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

                    return a6;

                },

            };

            [4,-61572,9,1957989437,1073741824,128,-2] || 4294967295;

            const v19 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

            const v22 = {

                valueOf() {

                    this || this;

                    return v19;

                },

            };

            return v22;

        }

        ("p").search(f9);

        return f5;

    }

    const v28 = new Worker(f5, { type: "function" });

    v28.getMessage(a4, this);

}

new F0();