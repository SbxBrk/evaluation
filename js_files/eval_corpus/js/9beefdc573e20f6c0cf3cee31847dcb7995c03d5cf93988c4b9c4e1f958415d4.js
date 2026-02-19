
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1(a2) {

        class C3 {

            p(a5, a6, a7, a8) {

                f0();

            }

        }

        const v11 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];

        const t7 = [-58284,14,-1073741824,7947,-1,255];

        t7[4294967295n] = f1;

        class C13 {

            2981 = v11;

        }

        return f1;

    }

    return f1;

}

new Worker(f0, { type: "function" });