
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        try { Math(); } catch (e) {}

        const v9 = Array(2891);

        function f10(a11) {

            return Array;

        }

        const v13 = { arguments: v9 };

        Worker(f10);

        const v17 = new Uint16Array(2338);

        v17.buffer;

    }

    ("p").search(f5);

    return f1;

}

const v24 = new Worker(f1, { type: "function" });

v24.getMessage();