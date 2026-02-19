
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {

        function f2(a3) {

            let v4 = this;

            v4 = this;

            class C5 {

            }

            class C6 extends C5 {

            }

            delete C6[C6];

            return f2;

        }

        new Worker(f2, { type: "function" });

    }

}