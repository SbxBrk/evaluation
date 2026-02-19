
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function F1() {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f3(a4) {

        class C6 {

        }

        const v8 = new FinalizationRegistry(Date);

        v8.register(C6);

        function f10(a11, a12) {

            v8.unregister();

            return a4;

        }

        const v16 = {

            valueOf(a15) {

                return a15;

            },

        };

        return v16;

    }

    const v18 = new f3(F1, f3, f3(f3));

    v18.constructor;

    gc();

    gc();

}

const v26 = new Worker(f0, { type: "function" });

v26.getMessage();