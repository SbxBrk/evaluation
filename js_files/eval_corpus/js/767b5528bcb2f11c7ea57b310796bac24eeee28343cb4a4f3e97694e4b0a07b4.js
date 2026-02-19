
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function F5() {

            if (!new.target) { throw 'must be called with new'; }

        }

        class C7 {

            constructor(a9) {

                try { new F5(...a9); } catch (e) {}

            }

        }

        const v11 = new C7(C7);

        const t11 = v11.constructor;

        new t11();

    }

    return f0;

}

const v17 = new Worker(f0, { type: "function" });

v17.getMessage(v17, v17);