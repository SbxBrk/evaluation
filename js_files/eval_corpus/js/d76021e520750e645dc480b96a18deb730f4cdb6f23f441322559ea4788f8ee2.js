
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3, a4) {

    function f5() {

        class C6 {

        }

        const v10 = C0 >>> f1(f5, a2);

        v10 % 4;

        4294967296 * v10;

    }

    ("p").search(f5);

}

const v18 = new Worker(f1, { type: "function" });

v18.getMessage();