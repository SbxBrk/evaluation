
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    let v3 = 0;

    do {

        const v5 = Symbol.dispose;

        const v7 = {

            [v5]() {

            },

        };

        using v8 = v7;

        v3++;

    } while (v3 < 0)

    return v3;

}

const v12 = f0();

class C13 {

    constructor(a15, a16) {

        const v17 = this.e;

        v17(C13, a15, v17, v12);

        %OptimizeFunctionOnNextCall(f0);

    }

    e = f0;

}

new C13(C13, C13);

new C13();