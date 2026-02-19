
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5, a6, a7) {

        return /[xyz](?<a>)?/d["exec"]("exec");

    }

    f4(a1, f4, f0);

    return f4();

}

const v15 = { type: "function" };

const v16 = new Worker(f0, v15);

v16.getMessage(Worker, v16, v16, Worker, v15);