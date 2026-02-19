
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {

        function f2(a3, a4, a5) {

            function f6(a7, a8) {

                eval();

                f2 = this;

                return C0;

            }

            return f2;

        }

        new Worker(f2, { type: "function" });

    }

}