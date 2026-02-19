
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

class C1 extends f0 {

    constructor(a3, a4, a5) {

        super();

        function f6(a7, a8) {

            const v10 = eval(a4);

            for (let v11 = 0; v11 < 5; v11++) {

                function F12(a14, a15) {

                    if (!new.target) { throw 'must be called with new'; }

                }

            }

            return v10;

        }

        new Worker(f6, { type: "function" });

    }

}

new C1(f0, f0, f0);