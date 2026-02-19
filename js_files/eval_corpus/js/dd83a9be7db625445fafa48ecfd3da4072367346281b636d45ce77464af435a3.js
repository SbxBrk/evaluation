
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    function f4(a5) {

        new Uint8ClampedArray(702453106);

        return a2;

    }

    Object.defineProperty(this, "onmessage", { enumerable: true, get: f4 });

    return f1;

}

const v11 = new Worker(f1, { type: "function" });

v11["getMessage"]();