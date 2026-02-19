
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

new C0();

class C3 {

    constructor(a5) {

        function f6() {

            function f8(a9) {

            }

            this.onmessage = f8;

            const v10 = %WasmArray();

        }

        const v13 = { type: "function" };

        Object.defineProperty(v13, "flushDenormals", { writable: true, configurable: true, value: v13 });

        new Worker(f6, v13);

    }

}

new C3();

new C3("atan2");