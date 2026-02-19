
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        let v5 = {};

        v5--;

        return a1;

    }

    f4();

    f0();

    return a2;

}

const v11 = { type: "function" };

const v12 = new Worker(f0, v11);

v12.getMessage(v11, Worker, Worker);