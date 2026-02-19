
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [512,-6562,-2,536870887,4096];

function f1() {

    function f3(a4) {

        return f1 * -1000.0;

    }

    this.onmessage = f3;

    return this;

}

const v9 = [];

const v11 = new Worker(f1, { type: "function" });

v11["postMessage"](v0, v9);