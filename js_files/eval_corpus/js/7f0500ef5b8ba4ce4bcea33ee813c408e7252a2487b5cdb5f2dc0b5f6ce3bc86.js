
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let [i9, i10] = (() => {

            new Uint8Array(268435439);

            return [10, 10];

        })();

        i10;

        (() => {

            async function* f13(a14, a15, a16, a17) {

                const v18 = /(?<=)/udsy;

                function f19() {

                    for (let v20 = 0; v20 < 5; v20++) {

                        const v22 = ("unshift").constructor;

                        const v23 = v22.__lookupSetter__;

                        try { v23(); } catch (e) {}

                        v22.fromCharCode(v18);

                    }

                }

                f19();

                return f0;

            }

            const v27 = f13();

            v27.next(v27);

            i10--;

        })()) {

    }

}

const v35 = new Worker(f0, { type: "function" });

v35.getMessage();