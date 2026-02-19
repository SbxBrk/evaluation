
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

class C1 extends C0 {

    constructor(a3, a4) {

        super();

        function f5(a6, a7) {

            function f9(a10) {

                function f11() {

                    return a10;

                }

                if (f11 === undefined) {

                    const t11 = "replace";

                    t11.length = 16;

                    class C16 {

                        #m(a18) {

                        }

                    }

                    for (const v19 of "replace") {

                    }

                    const v20 = new C16();

                    const v21 = v20?.constructor;

                    try { v21(); } catch (e) {}

                    function F23(a25) {

                        if (!new.target) { throw 'must be called with new'; }

                    }

                    class C26 extends F23 {

                    }

                }

                return this;

            }

            this.onmessage = f9;

            return f9;

        }

        new Worker(f5, { type: "function" });

    }

}

new C1(C0, C1);