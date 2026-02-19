
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        /a$^xxx$n361*/ud;

        return a2;

    }

    ("p").search(f4);

    return "p";

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();