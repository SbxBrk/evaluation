
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(4096);

function f3(a4) {

    for (let i6 = 10, i7 = 10;

        i7;

        (() => {

            i6--;

            i7--;

            function f12(a13) {

                const v16 = d8.test.FastCAPI;

                const v17 = new v16();

                return v17.overloaded_add_all_32bit_int_no_sig(f12, v17, v16, f12, v17);

            }

            f12();

        })()) {

        v2[622] %= i6;

    }

    return a4;

}

const t18 = f3(f3);

t18();

%OptimizeFunctionOnNextCall(f3);

f3();