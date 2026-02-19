
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i1 = 0;

    (() => {

        let v3 = 0;

        while ((() => {

                const v5 = v3 < 30271;

                const v7 = {

                    valueOf() {

                        return v5;

                    },

                };

                return v5;

            })()) {

            v3++;

        }

        return i1 < 8;

    })();

    i1++) {

    for (let v13 = 0; v13 < 32; v13++) {

        const v16 = new WeakMap();

        try { v16.set(); } catch (e) {}

        "p" + v13;

    }

}