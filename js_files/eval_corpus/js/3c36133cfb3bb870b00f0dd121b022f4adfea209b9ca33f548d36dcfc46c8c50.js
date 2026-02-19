
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

}

class C4 extends F0 {

    constructor(a6, a7, a8, a9) {

        super();

        const v11 = Symbol.dispose;

        const v13 = {

            [v11]() {

            },

        };

        function F14(a16) {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v20 = new Uint8ClampedArray(4096);

        new Float32Array(F14, ...v20, 4096);

        using v22 = v13;

    }

}

new C4();