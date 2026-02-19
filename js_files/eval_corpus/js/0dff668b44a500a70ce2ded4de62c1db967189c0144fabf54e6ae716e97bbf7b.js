
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -2.0;

class C2 {

}

class C3 extends C2 {

    constructor(a5, a6) {

        super();

        function f7(a8, a9) {

            async function* f10(a11, a12, a13) {

                v0 = 9007199254740992n;

                function f14(a15, a16, a17) {

                    function f19(a20) {

                        const v23 = {

                            f: a20,

                            [-4294967295](a22) {

                            },

                        };

                        v23[65536] = v23;

                        return v23;

                    }

                    function F24(a26, a27) {

                        if (!new.target) { throw 'must be called with new'; }

                        for (let i29 = 0; i29;) {

                        }

                    }

                }

                await 9007199254740992n;

                return f14;

            }

            return a5;

        }

        new Worker(f7, { type: "function" });

    }

}

new C3(C2, v0);