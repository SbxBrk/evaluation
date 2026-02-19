
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {

        function f3(a4, a5) {

            return a5;

        }

        const v7 = Symbol.dispose;

        const v8 = v7.description;

        for (let v10 = 0; v10 < 5; v10++) {

            function F11(a13) {

                if (!new.target) { throw 'must be called with new'; }

            }

            Symbol(v8, v10, Map, f3);

            Reflect.construct(Map, [a2]);

            const v21 = new Uint8ClampedArray(4096);

            new Float32Array(F11, ...v21, 4096);

        }

        const v24 = {

            [v7]() {

            },

        };

        const v25 = `

        `;

        using v26 = v24;

    }

}

try { new C0(C0); } catch (e) {}

new C0();