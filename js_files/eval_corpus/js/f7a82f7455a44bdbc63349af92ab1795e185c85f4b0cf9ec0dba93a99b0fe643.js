
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(9);

let v3 = "05TC";

function f5(a6, a7, a8) {

    function f9(a10) {

        class C11 {

        }

        const v12 = C11.toString();

        v3 = v12;

        try { v2.some(b); } catch (e) {}

        const v18 = {

            set b(a17) {

            },

        };

        gc();

        const v20 = a7[1593];

        const v22 = ("268435456").repeat(a10);

        Uint8Array().slice(v22);

        v20 > v20;

        switch (9) {

            case 1593:

                function f26() {

                    return f26;

                }

                f9(a7);

        }

        v12.localeCompare();

        return C11;

    }

    return v3;

}

new Worker(f5, { type: "function" });