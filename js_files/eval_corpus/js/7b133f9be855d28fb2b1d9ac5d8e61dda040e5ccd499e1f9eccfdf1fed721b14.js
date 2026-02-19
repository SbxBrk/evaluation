
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {

    function f9(a10) {

        a10.b /= 128;

        return this;

    }

    this.onmessage = f9;

    return f4;

}

const v13 = [Uint8ClampedArray,"isFinite",this];

new Worker(f4, { arguments: v13, type: "function" });