
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -2.0;

class C2 {

}

class C4 extends C2 {

    constructor(a6, a7) {

        super();

        function f8(a9, a10) {

            async function* f11(a12, a13, a14) {

                v0 <<= a10;

                v0 = 9007199254740992n;

                let [] = a13;

                await 9007199254740992n;

                yield -39597;

                return a13;

            }

            f11();

            return a10;

        }

        new Worker(f8, { type: "function" });

    }

}

new C4();