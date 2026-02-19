
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    class C1 {

        static {

            function f3(a4) {

                let v5 = this;

                v5 = this;

                class C6 {

                }

                return f3;

            }

            const v10 = new Worker(f0, { type: "function" });

            v10.onmessage;

        }

    }

    return C1;

}

f0();

f0();