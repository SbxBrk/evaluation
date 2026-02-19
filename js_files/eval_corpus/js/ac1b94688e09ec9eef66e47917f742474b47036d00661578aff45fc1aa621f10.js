
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

    constructor(a3, a4) {

        super();

        const v6 = Symbol.dispose;

        const v8 = {

            [v6]() {

            },

        };

        using v9 = v8;

        %OptimizeMaglevOnNextCall(C1);

    }

}

new C1();

new C1();

new C1();