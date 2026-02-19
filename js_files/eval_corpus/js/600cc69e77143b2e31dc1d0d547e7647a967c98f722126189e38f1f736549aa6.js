
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1(a2) {

        this.console.profile();

        return a2;

    }

    f1(f1);

    return f1;

}

Array.toJSON = f0;

function f8(a9, a10) {

    return a9;

}

const v13 = [Array];

new Worker(f8, { arguments: v13, type: "function" });