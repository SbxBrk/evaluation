
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

    function f6(a7, a8, a9) {

        function f10() {

            return (129)[/TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy];

        }

        ("p").search(f10);

        return F1;

    }

    const v18 = new Worker(f6, { type: "function" });

    v18.getMessage(F1);

}

new F1(F1, 129, 129);