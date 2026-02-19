
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v3 = new Uint32Array(3127);

    return v3;

}

class C4 {

}

Object.defineProperty(C4, "toJSON", { writable: true, configurable: true, enumerable: true, value: f0 });

function f5(a6, a7) {

    function f9(a10, a11) {

        return f9;

    }

    f9(f9, f9);

    function f13(a14) {

        return a14;

    }

    this.onmessage = f13;

    return this;

}

const v17 = [C4];

new Worker(f5, { arguments: v17, type: "function" });