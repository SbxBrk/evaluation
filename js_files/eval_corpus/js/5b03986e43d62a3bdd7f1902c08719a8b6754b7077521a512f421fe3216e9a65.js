
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

}

function f5(a6, a7, a8) {

    function f9() {

        return (delete a8?.[F1])?.[F1]?.[Date];

    }

    return ("p").search(f9);

}

const v18 = new Worker(f5, { type: "function" });

v18.getMessage(F1, F1, Date, F1);