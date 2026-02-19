
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    function f4() {

        return f1;

    }

    class C5 {

        constructor(a7, a8, a9, a10) {

            const v11 = this.constructor;

            try { new v11(a8, a7, this); } catch (e) {}

            this.constructor = f4;

            const v13 = this.constructor;

            async function f14(a15, a16) {

                await using v18 = { 8: -4294967297 };

                return a15;

            }

            let v19;

            try { v19 = new v13(a3); } catch (e) {}

            v19.length;

        }

    }

    new C5();

    return -4294967297;

}

f1(-4294967297, f1);