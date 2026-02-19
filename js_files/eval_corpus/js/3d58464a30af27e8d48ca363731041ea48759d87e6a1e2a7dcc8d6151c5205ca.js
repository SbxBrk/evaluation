
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);

function f4(a5) {

    for (let i7 = -8, i8 = 10;

        i8;

        (() => {

            i7--;

            i8--;

            function f13(a14) {

                const v17 = d8.test.FastCAPI;

                const v18 = new v17();

                return v18.overloaded_add_all_32bit_int_no_sig(f13, v18, v17, f13, a14);

            }

            f13(v3);

        })()) {

        v3[4] /= i7;

    }

    return a5;

}

const v23 = f4(f4);

v23(v23, Uint8Array, f4, -8);

%OptimizeFunctionOnNextCall(f4);

f4();