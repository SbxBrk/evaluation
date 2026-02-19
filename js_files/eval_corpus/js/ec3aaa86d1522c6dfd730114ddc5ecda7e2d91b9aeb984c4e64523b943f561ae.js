
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5() {

            return a3;

        }

        class C6 extends f5 {

            constructor(a8, a9) {

                super();

                eval();

                for (let v12 = 0; v12 < 5; v12++) {

                    function f13(a14) {

                        return a14;

                    }

                    class C15 extends f13 {

                    }

                }

            }

        }

        new C6(a3, f5);

    }

    return f0;

}

const v20 = new Worker(f0, { type: "function" });

v20.getMessage();