
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f3() {

        return f0;

    }

    class C4 {

        constructor(a6, a7, a8, a9) {

            const v10 = this.constructor;

            try { new v10(); } catch (e) {}

            this.constructor = f3;

            const v12 = this.constructor;

            async function f13(a14, a15) {

                await using v17 = {};

                return v10;

            }

            let v18;

            try { v18 = new v12(); } catch (e) {}

            v18.length;

        }

    }

    new C4();

    return a2;

}

f0(f0, f0);