
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

class C1 {

    constructor(a3) {

        function f4() {

            function f6(a7) {

            }

            this.onmessage = f6;

            const v8 = %WasmArray();

        }

        new Worker(f4, { type: "function" });

    }

}

new C1();

new C1();

new C1();

async function* f17(a18, a19) {

    yield* -5;

}

f17();

f17();