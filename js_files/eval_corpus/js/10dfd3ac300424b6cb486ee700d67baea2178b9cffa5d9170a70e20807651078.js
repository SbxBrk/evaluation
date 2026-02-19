
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    for (let i3 = 0, i4 = 10;

        i3 < i4;

        (() => {

            const v8 = [];

            function f9(a10, a11, a12) {

                1073741823 in v8;

                return a12;

            }

            f9();

            i3++;

        })()) {

    }

    return f0;

}

const v22 = new Worker(f0, { type: "function" });

v22.getMessage(Worker);