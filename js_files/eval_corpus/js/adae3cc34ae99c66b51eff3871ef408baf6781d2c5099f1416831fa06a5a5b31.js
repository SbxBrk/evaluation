
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3() {

        return a1;

    }

    class C4 {

        constructor(a6, a7, a8, a9) {

            const v10 = this.constructor;

            try { new v10(); } catch (e) {}

            this.constructor = f3;

            const v12 = this.constructor;

            async function f13(a14, a15) {

                await using v17 = {};

                do {

                } while ((() => {

                        const v20 = 0 < 8;

                        v20 || v20;

                        return v20;

                    })())

                return f0;

            }

            let v22;

            try { v22 = new v12(f3, a6, f0, f0, f3); } catch (e) {}

            v22.length;

        }

    }

    new C4(a2, a1, f0, f3);

    return a2;

}

f0(f0, f0);