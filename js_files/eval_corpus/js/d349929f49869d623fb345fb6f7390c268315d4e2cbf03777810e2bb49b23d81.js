
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    const v3 = {};

    using v4 = v3;

    for (let v5 = 0; v5 < 5; v5++) {

        class C8 {

        }

        class C9 extends C8 {

            [2026702522];

            #valueOf(a11, a12, a13, a14) {

                C8[4294967296] /= 4;

            }

            static [C8];

            static [911722349n] = 4;

            static ["1000"];

            static n(a16, a17) {

                this.d = v4;

            }

        }

        function f18() {

        }

    }

    return v3;

}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();