
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

class C1 extends C0 {

}

new C1();

function f3(a4, a5, a6) {

    for (let [i16, i17] = (() => {

            class C8 {

                o(a10) {

                    for (let i = 0; i < 250; i++) {

                    }

                }

            }

            const v11 = new C8();

            v11.o();

            new Uint8Array(268435439);

            return [10, 10];

        })();

        i17;

        (() => {

            function f20(a21, a22, a23, a24) {

                for (let v25 = 0; v25 < 5; v25++) {

                }

            }

            f20().next();

            i17--;

        })()) {

    }

}

const v34 = new Worker(f3, { type: "function" });

v34.getMessage();