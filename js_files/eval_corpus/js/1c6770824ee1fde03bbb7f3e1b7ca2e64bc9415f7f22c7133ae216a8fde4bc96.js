
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    function f4() {

        const v10 = {

            f: f4,

            n() {

                const v6 = super.b;

                Object.defineProperty(this, this, { enumerable: true, value: BigUint64Array });

                BigUint64Array[BigUint64Array] &= v6?.b;

                super.valueOf();

                super.b;

            },

        };

    }

}

new Worker(f1, { type: "function" });