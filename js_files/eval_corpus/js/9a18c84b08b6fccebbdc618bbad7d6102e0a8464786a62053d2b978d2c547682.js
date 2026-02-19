
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {

        function f2() {

            function f3(a4) {

                let v5 = 798453871;

                ~v5;

                v5--;

                return f2;

            }

            this.onmessage = f3;

            return f3;

        }

        new Worker(f2, { type: "function" });

    }

}