
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {

    function f5(a6, a7, a8) {

        class C9 {

        }

        function F10(a12, a13, a14, a15) {

            if (!new.target) { throw 'must be called with new'; }

        }

        function f16(a17, a18, a19) {

            for (let i = 0; i < 5; i++) {

                C9 > a18;

                typeof F10;

            }

        }

        f16();

        f16();

        return a1;

    }

    new Worker(f5, { type: "function" });

    return a4;

}

const v28 = f0();

f0(f0, f0, v28, v28);