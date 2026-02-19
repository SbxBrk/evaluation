
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

    const v5 = [512,-6562,-2,536870887,4096];

    function f6() {

        function f8(a9) {

            return f8;

        }

        this.onmessage = f8;

        return a4;

    }

    const v13 = new Worker(f6, { type: "function" });

    v13["postMessage"](v5);

}

const v16 = new F0();

const v17 = v16.constructor;

new v17(v16, v17);