
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.66469588301522,-5.085785195812283e+307,-4.0,3.0,-5.0,-1e-15];

function f1() {

    for (let v2 = 0; v2 < 5; v2++) {

        for (const v3 of v0) {

            const v8 = {

                set a(a5) {

                    eval(v3);

                },

            };

            using v9 = v8;

        }

    }

    return v0;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();