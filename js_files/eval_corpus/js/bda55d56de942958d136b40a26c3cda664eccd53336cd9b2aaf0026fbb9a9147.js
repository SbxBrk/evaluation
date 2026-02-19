
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {

        function f5(a6, a7) {

            function f9(a10) {

                a6 | 268435440;

                return f9;

            }

            this.onmessage = f9;

            const v12 = %WasmArray();

            return f5;

        }

        new Worker(f5, { type: "function" });

    }

}

new C1(C1, C1);

new C1();