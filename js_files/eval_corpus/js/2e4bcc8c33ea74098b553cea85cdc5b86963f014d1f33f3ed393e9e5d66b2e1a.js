
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Uint16Array {

    static {

        function f4(a5) {

            function f7(a8) {

                a8 / 544405881;

                return f4;

            }

            this.onmessage = f7;

            this[89] *= 77;

            return C2;

        }

        new Worker(f4, { type: "function" });

    }

}