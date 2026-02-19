
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,-4.427639709174855,1e-15,499654.8236879809];

function f1() {

    try { this.postMessage(f1); } catch (e) {}

    function f4(a5) {

        return f4;

    }

    this.onmessage = f4;

    return v0[5];

}

const v10 = new Worker(f1, { type: "function" });

v10[Symbol.toPrimitive] = f1;

v10 != 512;