
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        function f2() {

            return f2;

        }

        class C3 {

            constructor(a5, a6, a7, a8) {

                const v9 = this.constructor;

                try { new v9(); } catch (e) {}

                this.constructor = f2;

                const t10 = this.constructor;

                new t10();

            }

        }

        new C3(v1, v1, f2, f0);

    `;

    return eval(v1);

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage();