
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

        /xyz{1,}^xxx$/vgy;

        return v5;

    }

    return ("p").search(f4);

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();