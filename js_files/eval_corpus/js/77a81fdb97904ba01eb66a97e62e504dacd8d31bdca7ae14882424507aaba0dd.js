
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {

    function f5(a6) {

        new Uint8ClampedArray(702453106);

    }

    Object.defineProperty(this, "onmessage", { enumerable: true, get: f5 });

}

const v12 = new Worker(f2, { type: "function" });

v12["getMessage"]();