
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F4(a6, a7) {

        if (!new.target) { throw 'must be called with new'; }

        const v11 = new Float32Array(2344);

        const v12 = /[r(?:ab)|cde]/ug;

        function f14(a15, a16, a17) {

            return "gZGb";

        }

        const v18 = ("gZGb").anchor(v11);

        Date[v18];

        v18.replace(v12, f14);

    }

    new F4(a3, f0);

    return a2;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage(Worker, v25, v25, "function", "function");