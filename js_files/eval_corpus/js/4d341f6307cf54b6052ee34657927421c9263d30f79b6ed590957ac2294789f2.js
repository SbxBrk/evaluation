
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = { ..."string" };

function f2(a3, a4) {

    function f6(a7) {

        return v1;

    }

    this.onmessage = f6;

    f6 / f6;

    return a3;

}

const v11 = [v1];

new Worker(f2, { arguments: v11, type: "function" });