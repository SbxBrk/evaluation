
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(4096);

function f4(a5) {

    for (let i7 = 65535, i8 = 10;

        i8;

        (() => {

            i7--;

            i8--;

            function f13(a14) {

                const v17 = d8.test.FastCAPI;

                const v18 = new v17();

                v18.overloaded_add_all_32bit_int_no_sig(f13, v18, v17, f13, a14);

                return a5;

            }

            f13();

        })()) {

        v3[622] %= i7;

    }

    return a5;

}

const t19 = f4(f4);

t19();

%OptimizeFunctionOnNextCall(f4);

f4(65535);