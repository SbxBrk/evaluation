
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v31 = {

    toString(a1, a2, a3, a4) {

        function f5(a6, a7, a8, a9) {

            const v11 = ({ ...this }).testRunner;

            function f12(a13, a14, a15) {

                async function f16(a17, a18, a19) {

                    function f20(a21, a22) {

                        return a19;

                    }

                    a17.then = f20;

                    return a4;

                }

                f16();

                return a14;

            }

            const v27 = new Worker(f12, { type: "function" });

            v11.quit(a3, a3, v27.getMessage("function", v27));

            return "function";

        }

        return f5();

    },

};

v31.toString();