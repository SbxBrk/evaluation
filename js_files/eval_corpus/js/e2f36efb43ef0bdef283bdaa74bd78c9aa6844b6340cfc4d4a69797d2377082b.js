
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {

        function f2() {

            function f3(a4) {

                function f8(a9) {

                    ["function",-2147483649n,{},11n];

                    return f8;

                }

                return this;

            }

            this.onmessage = f3;

            return this;

        }

        new Worker(f2, { type: "function" });

    }

}