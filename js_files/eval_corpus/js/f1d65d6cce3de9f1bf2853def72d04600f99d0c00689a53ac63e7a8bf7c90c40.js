
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        return { [1295405092n]: -65536n };

    }

    ("p").search(f4);

    return f4;

}

const v12 = { type: "function" };

const v13 = new Worker(f0, v12);

v13.getMessage(v12, v12, v13);