
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        class C5 {

            m(a7) {

                function f8(a9, a10) {

                    this ? a9 : this;

                    [] = a9;

                    return a7;

                }

            }

        }

        return a1;

    }

    ("p").search(f4);

    return a1;

}

const v17 = new Worker(f0, { type: "function" });

v17.getMessage("function", Worker, v17, Worker, v17);