
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = -2.0;

class C4 {

}

class C5 extends C4 {

    constructor(a7, a8) {

        super();

        function f9(a10, a11) {

            async function* f12(a13, a14, a15) {

                v2 = 9007199254740992n;

                function f17(a18, a19, a20) {

                    function F21(a23, a24) {

                        if (!new.target) { throw 'must be called with new'; }

                        for (let i26 = 0; i26;) {

                        }

                    }

                }

                await 9007199254740992n;

            }

            f12();

        }

        new Worker(f9, { type: "function" });

    }

}

new C5();