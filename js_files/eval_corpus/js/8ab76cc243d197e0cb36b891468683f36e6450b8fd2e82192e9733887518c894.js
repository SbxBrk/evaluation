
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

class C1 extends C0 {

    constructor(a3, a4) {

        super();

        function f5(a6, a7) {

            class C12 {

            }

            const v13 = [90.38772463432883,-3.0,5.968903574409827];

            v13 ?? v13;

            for (let v15 = 0; v15 < 5; v15++) {

                const v16 = v15 != v15;

                const v18 = ~-663532.7850352083;

                v18 != v18;

                new Uint16Array(255);

                new Int8Array();

                const v25 = new Float64Array(255, v15, 255);

                v25.__proto__ = Uint32Array;

                function F26(a28) {

                    if (!new.target) { throw 'must be called with new'; }

                }

                try { new F26(a3); } catch (e) {}

                const v31 = new Uint8ClampedArray(4096);

                const v32 = new Float32Array(F26, ...v31, 4096);

                v32[0] = v32;

                function F33(a35, a36, a37) {

                    if (!new.target) { throw 'must be called with new'; }

                    this.propertyIsEnumerable(C12, v32);

                }

                v16 && v16;

            }

            return C1;

        }

        new Worker(f5, { type: "function" });

    }

}

new C1(C0, C0);