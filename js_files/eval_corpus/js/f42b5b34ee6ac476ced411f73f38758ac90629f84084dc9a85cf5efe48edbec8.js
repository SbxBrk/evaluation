
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        /(?<a>(?<b>(?<c>(?<d>.).).).)/udg;

        f4 | -2;

        return /(?<a>.)\k<a>/musg;

    }

    ("p").search(f4);

    return "p";

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();