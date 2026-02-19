
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f5(a6, a7) {

        const v8 = a6.prototype;

        try { v8.terminateAndWait(); } catch (e) {}

        return a7;

    }

    f5(Worker);

    f5("function");

    return f5;

}

const v12 = f0(f0, f0);

class C13 {

    constructor(a15, a16) {

        this.e(a16, v12, this, C13);

        %OptimizeFunctionOnNextCall(f0);

        f0();

    }

    e = f0;

}

new C13(f0, f0);