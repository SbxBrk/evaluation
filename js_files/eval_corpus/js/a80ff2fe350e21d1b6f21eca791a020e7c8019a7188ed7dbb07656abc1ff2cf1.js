
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor();

const v4 = constructor(constructor, v2, v2, constructor, 479522336).Intl;

const t2 = v4.DateTimeFormat;

t2().formatRange(479522336, 479522336);

const v10 = this.WebAssembly;

const v11 = v10.instantiate();

const v28 = {

    toString(a13, a14, a15, a16) {

        function f17(a18, a19, a20, a21) {

            const v22 = { ...this, maxByteLength: 3853 };

            v22.testRunner.quit(a20, v2, a15, v22, a21);

            return v4;

        }

        class C25 {

        }

        const v26 = new C25();

        f17(f17, v10, v11, v26);

        return a15;

    },

};

v28.toString();