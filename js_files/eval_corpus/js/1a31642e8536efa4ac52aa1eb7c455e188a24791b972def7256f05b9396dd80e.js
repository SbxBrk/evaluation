
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {

        const v6 = a4 !== 128;

        function f7(a8, a9, a10) {

            gc({});

        }

        const v16 = [2,"function",v6];

        new Worker(f7, { arguments: v16, type: "function" });

    }

}

const v19 = new C2(128);

new C2(v19, 128);