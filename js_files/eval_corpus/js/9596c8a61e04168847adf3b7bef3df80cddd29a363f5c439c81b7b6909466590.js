
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    for (let i3 = 0, i4 = 10;

        i3 < i4;

        (() => {

            function f8(a9, a10, a11) {

                const v13 = new Uint8ClampedArray();

                v13[461] = a11;

                return f8;

            }

            f8(f8, f8, f8);

            i3++;

        })()) {

    }

    return f0;

}

const v21 = new Worker(f0, { type: "function" });

v21.getMessage();