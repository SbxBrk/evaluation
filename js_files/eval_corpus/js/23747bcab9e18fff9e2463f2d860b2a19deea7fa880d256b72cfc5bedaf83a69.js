
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        new Int8Array(178088607);

        class C9 {

        }

        class C10 extends C9 {

        }

        const v11 = new C10();

        const v12 = { ..."268435456", c: v11 };

        class C13 {

        }

        const v15 = new Int8Array(1293);

        for (let i = 0; i < 100; i++) {

            v15.join();

        }

        class C17 extends C13 {

        }

        class C18 {

        }

        return v0;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();