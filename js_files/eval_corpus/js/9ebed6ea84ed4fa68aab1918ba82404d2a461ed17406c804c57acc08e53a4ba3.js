
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

class C1 {

}

class C3 {

}

class C5 extends C3 {

    constructor(a7, a8) {

        super();

        function f9(a10, a11) {

            async function* f12(a13, a14, a15) {

                C1[3154] = v0;

                this.f -= a13;

                let [] = a14;

                await 9007199254740992n;

                yield -39597;

                return a14;

            }

            f12(a11, 9007199254740992n, C1);

            return f12;

        }

        new Worker(f9, { type: "function" });

    }

}

new C5();