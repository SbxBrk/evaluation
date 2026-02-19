
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f2(a3, a4, a5) {

        function f6() {

            /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;

            function f8(a9, a10) {

                return a9;

            }

            const v12 = constructor();

            try { v12(); } catch (e) {}

            /a\Bb/mdvi;

            return a3;

        }

        return ("p").search(f6);

    }

    const v20 = new Worker(f2, { type: "function" });

    v20.getMessage();

    return C0;

}

C0.constructor = f1;

const t21 = C0.constructor;

t21();