
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function F1(a3, a4, a5) {

        if (!new.target) { throw 'must be called with new'; }

        function f6(a7, a8, a9) {

            function f10() {

                /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

                /xyz{1,}^xxx$/vgy;

                return a5;

            }

            ("p").search(f10);

            return f10;

        }

        const v18 = new Worker(f6, { type: "function" });

        v18.getMessage();

    }

    new F1();

    return f0;

}

f0();