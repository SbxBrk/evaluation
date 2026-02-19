
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = [];

class C3 extends Array {

    constructor(a5, a6) {

        for (let i = 0; i < 5; i++) {

            const v9 = new Uint32Array(3127);

            function f11() {

                return v9;

            }

            [BigInt64Array,f11,...BigInt64Array] = f11();

        }

        super();

        v2 ||= Array;

        const v14 = Symbol.dispose;

        const v16 = {

            [v14]() {

            },

        };

        using v17 = v16;

    }

}

new C3();