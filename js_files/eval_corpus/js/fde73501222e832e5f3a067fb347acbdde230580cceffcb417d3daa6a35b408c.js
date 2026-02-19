
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let i6 = 0, i7 = 10; i7; i7--) {

    }

    for (let v13 = 0; v13 < 5; v13++) {

        const v16 = new WeakMap();

        class C17 {

            constructor(a19, a20) {

                v16.set(v16);

            }

        }

        new C17(WeakMap, v13);

        gc({});

    }

    return a3;

}

const v28 = new Worker(f0, { type: "function" });

v28.getMessage();