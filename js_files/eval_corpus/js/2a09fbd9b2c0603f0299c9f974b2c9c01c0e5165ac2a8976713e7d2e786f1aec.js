
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Array(Array);

    for (let i5 = 0, i6 = 10;

        i5 < i6;

        (() => {

            function f10(a11, a12, a13) {

                return f10;

            }

            i5++;

            v2.e;

            function F16(a18) {

                if (!new.target) { throw 'must be called with new'; }

                this.c = a18;

            }

            new F16(Array);

        })()) {

    }

    return f0;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage();