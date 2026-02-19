
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F4(a6) {

        if (!new.target) { throw 'must be called with new'; }

        /(?<a>(?<b>(?<c>(?<d>.).).).)/udg.test(a6);

    }

    new F4();

    return f0;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();