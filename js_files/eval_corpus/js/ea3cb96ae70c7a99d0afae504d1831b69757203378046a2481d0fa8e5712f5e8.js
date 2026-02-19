
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v7 = new Int16Array(58);

    async function f8(a9, a10) {

        for (const v11 of v7) {

            for (const v12 in v11) {

                const v14 = Symbol.asyncDispose;

                const v20 = {

                    value: v12,

                    d: Int32Array,

                    set g(a16) {

                        super.max();

                    },

                    [v14]() {

                        v14(v14, this, a9, f1);

                    },

                };

                await using v21 = v20;

            }

        }

        return a10;

    }

    f8();

    return 58;

}

const v26 = new Worker(f1, { type: "function" });

v26.getMessage();