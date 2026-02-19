
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #m(a2, a3, a4, a5) {

        function f6() {

            function f7(a8) {

                try {

                    function f9(a10, a11, a12, a13) {

                        return a10;

                    }

                } catch(e14) {

                }

                return a5;

            }

            return f6;

        }

    }

}

const v15 = C0.toString(C0);

function f16(a17, a18) {

    return v15;

}

const v21 = [C0,v15];

new Worker(f16, { arguments: v21, type: "function" });