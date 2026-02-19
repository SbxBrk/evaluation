
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 7;

}

class C2 extends f1 {

    constructor(a4, a5, a6) {

        super();

        function f7(a8, a9) {

            eval();

            for (let v12 = 0; v12 < 5; v12++) {

                function F13(a15, a16) {

                    if (!new.target) { throw 'must be called with new'; }

                    f7(7, v12);

                }

            }

            return a9;

        }

        new Worker(f7, { type: "function" });

    }

}

new C2(C2, C2, C2);