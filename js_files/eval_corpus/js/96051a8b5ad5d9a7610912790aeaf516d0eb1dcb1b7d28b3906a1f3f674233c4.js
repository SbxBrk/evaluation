
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(65535);

function f3(a4) {

    for (let i6 = 65535, i7 = 10;

        i7;

        (() => {

            i6--;

            i7--;

            function f12(a13) {

                const v16 = d8.test.FastCAPI;

                const v17 = new v16();

                return v17.overloaded_add_all_32bit_int_no_sig(f12, v17, v16, f12, a13);

            }

            f12(65535);

        })()) {

        v2[214] &= i6;

    }

    return a4;

}

const v22 = f3(f3);

v22(v22, v22);

%OptimizeFunctionOnNextCall(f3);

f3(Uint8Array);