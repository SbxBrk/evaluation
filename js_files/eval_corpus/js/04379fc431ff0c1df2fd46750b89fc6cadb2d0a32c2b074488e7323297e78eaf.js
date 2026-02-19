
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    async function f4(a5, a6, a7, a8) {

        for (let v10 = 0; v10 < 5; v10++) {

            ("toSorted").match(a1);

        }

        class C13 extends Uint32Array {

        }

        new C13();

        function f15(a16, a17, a18) {

            for (let v19 = 0; v19 < 5; v19++) {

                a16 = C13;

            }

            return a16;

        }

        f15();

        return a8;

    }

    f4();

    return a3;

}

f0.call();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();