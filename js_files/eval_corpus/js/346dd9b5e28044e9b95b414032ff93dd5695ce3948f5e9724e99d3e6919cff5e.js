
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static {

        function f3() {

            function f4(a5) {

                function f8(a9) {

                    ["function",-2147483649n,{ c: undefined }];

                    return f8;

                }

                return undefined;

            }

            this.onmessage = f4;

            return f4;

        }

        new Worker(f3, { type: "function" });

    }

}