
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    function f5(a6, a7, a8) {

        function f9() {

            return /[-\xf0\x9f\x92\xa9]+/;

        }

        ("p").search(f9);

        return f9;

    }

    const v16 = new Worker(f5, { type: "function" });

    v16.getMessage();

}

new F0();