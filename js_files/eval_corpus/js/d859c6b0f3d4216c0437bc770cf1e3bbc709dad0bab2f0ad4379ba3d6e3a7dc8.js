
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return Uint8ClampedArray;

}

function f2(a3, a4, a5) {

    function f6() {

        [[a4,a4,a4]];

        Math.atan2(f1, a5);

        Math.hypot();

        Math.trunc(Uint8ClampedArray);

        Math.fround();

        Math.log10(f1);

        const v15 = f1();

        Uint8ClampedArray(Math);

        for (const v18 in "2") {

            try {

            } catch(e20) {

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0();

                } catch (e) {}

            }

            v15();

        }

        const v28 = {

            valueOf(a24, a25, a26, a27) {

                return a4;

            },

        };

        /5a\Sc(H(?:a*)+7(?!\1(a\1)\1)\1?)+/mvgi;

        return a4;

    }

    ("p").search(f6);

    return f6;

}

const v35 = new Worker(f2, { type: "function" });

v35.getMessage();