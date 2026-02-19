
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f2(a3, a4, a5) {

        function f6() {

            return /Fxa\nb\bcLGd(?!\1(a\1)\1)\1/sgiy;

        }

        ("p").search(f6);

        return f2;

    }

    const v13 = new Worker(f2, { type: "function" });

    v13.getMessage();

    return C0;

}

C0.constructor = f1;

const v15 = C0.constructor;

v15(v15, v15, v15, v15, f1);