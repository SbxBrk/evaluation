
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    function f3(a4) {

        a1(f3, this);

        return f0;

    }

    const v7 = this.d8;

    const v8 = v7.debugger;

    v8.enable(v8, v8, v7, f0);

    Object.defineProperty(this, "onmessage", { enumerable: true, get: f3 });

    return f0;

}

const v13 = new Worker(f0, { type: "function" });

v13["getMessage"]();