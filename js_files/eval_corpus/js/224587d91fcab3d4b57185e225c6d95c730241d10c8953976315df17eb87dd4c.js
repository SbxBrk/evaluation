
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    typeof undefined;

    eval();

    using v8 = {};

    return f0;

}

const v9 = f0(f0, f0);

class C10 {

    constructor(a12, a13) {

        const v14 = this.e;

        v14();

        %OptimizeFunctionOnNextCall(v14);

    }

    e = f0;

}

new C10(f0, v9);

new C10();