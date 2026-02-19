
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return f0;

}

function f3(a4, a5, a6) {

    function f7() {

        function f8(a9, a10) {

            a10 | a9;

            a10 | a10;

            return a10;

        }

        f0 | a6;

        return f8;

    }

    return ("p").search(f7);

}

const v19 = new Worker(f3, { type: "function" });

v19.getMessage();