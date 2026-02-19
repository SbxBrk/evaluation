
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {

        function f4(a5) {

            class C6 {

            }

            function f7(a8, a9, a10) {

                for (const v11 in C6) {

                    C6[v11];

                }

            }

            f7();

        }

        new Worker(f4, { type: "function" });

    }

}

new C0();

new C0();