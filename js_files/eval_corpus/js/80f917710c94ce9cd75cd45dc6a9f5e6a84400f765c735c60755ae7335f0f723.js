
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {

        class C4 extends Set {

            constructor(a6, a7) {

                super();

                const v9 = Symbol.dispose;

                const v11 = {

                    [v9]() {

                    },

                };

                using v12 = v11;

                %OptimizeMaglevOnNextCall(C4);

            }

        }

        const v13 = new C4(C0, C0);

        function F14(a16, a17) {

            if (!new.target) { throw 'must be called with new'; }

            try { new a16(C0, C0, Set); } catch (e) {}

            C4.__proto__ = v13;

        }

        new F14(a2, a2);

        new F14(C4);

    }

}

new C0();

new C0();