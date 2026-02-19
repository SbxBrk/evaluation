
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

        const v12 = {

            n(a7, a8, a9, a10) {

                /[^A\[\]\{\}\(\)\%\^\ (?<a>.)\k<a>]/mdg;

                return v5;

            },

        };

        return v5;

    }

    return ("p").search(f4);

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage();