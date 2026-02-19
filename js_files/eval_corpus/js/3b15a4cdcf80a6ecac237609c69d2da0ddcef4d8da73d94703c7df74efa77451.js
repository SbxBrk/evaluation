
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = [f0,f0,f0];

        [v5];

        /(K(?:ab|cde)[\0]+)/mudi;

        return v5;

    }

    ("p").search(f4);

    return a3;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage(v13, Worker, f0, Worker, Worker);