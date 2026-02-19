
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f2(a3, a4, a5) {

        function f6() {

            return /a\Bb/mdvi;

        }

        ("p").search(f6);

        return a5;

    }

    const v13 = new Worker(f2, { type: "function" });

    v13.getMessage();

    return C0;

}

C0.constructor = f1;

const t15 = C0.constructor;

t15();