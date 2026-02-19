
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3() {

        return a2;

    }

    class C4 {

        constructor(a6, a7, a8, a9) {

            const v10 = this.constructor;

            try { new v10(a1, f3); } catch (e) {}

            this.constructor = f3;

            const v12 = this.constructor;

            async function f13(a14, a15) {

                await using v17 = {};

                /a\S/dvy;

                return v17;

            }

            let v19;

            try { v19 = new v12(); } catch (e) {}

            v19.length;

        }

    }

    const v21 = new C4();

    return v21;

}

f0(f0, f0);