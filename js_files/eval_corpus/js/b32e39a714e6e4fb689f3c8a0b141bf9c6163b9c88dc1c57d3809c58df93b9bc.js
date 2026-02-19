
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {

        function f2(a3, a4, a5) {

            let v6 = {};

            function f7(a8, a9) {

                eval(a8);

                (2896)["lastIndexOf"](...2896);

                v6 = this;

                return "lastIndexOf";

            }

            return f2;

        }

        new Worker(f2, { type: "function" });

    }

}