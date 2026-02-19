
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

const v2 = new F0();

function f8(a9, a10, a11) {

    let v12;

    try { v12 = Uint8Array(); } catch (e) {}

    const v14 = Symbol.dispose;

    const v16 = {

        [v14]() {

        },

    };

    using v17 = v16;

    const v18 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];

    function f19(a20, a21, a22) {

        a20.g = v12;

        function f23(a24, a25) {

            return a24;

        }

        function f26(a27, a28, a29) {

            return a28;

        }

        let v30 = 0;

        do {

            const t24 = 6;

            t24[536870889] ^= 4096;

            v30++;

        } while (v30 < 5)

        function f34(a35, a36, a37) {

            function f39() {

                const v40 = Date + Date;

                function f41(a42, a43, a44, a45) {

                    ~a42;

                    return a43;

                }

                const v47 = f41(v40);

                const t35 = "1000";

                t35[f39] = f23;

                function F48(a50, a51, a52, a53) {

                    if (!new.target) { throw 'must be called with new'; }

                    this.e = v47;

                    this.c = a37;

                    this.h = f39;

                }

                const v54 = new F48(v12, a37, v2, f26);

                new F48(a11, -2.0, a22);

                const v57 = [];

                function f58() {

                    const v60 = {

                        [v57]: 3.0,

                        valueOf() {

                            return this;

                        },

                    };

                    v60.valueOf(a35, v60, v14, v60, v60).entries();

                }

                try { f58(); } catch (e) {}

                const v65 = {

                    get f() {

                        return 3.0;

                    },

                };

                return v54;

            }

            f39();

            f39();

            return a37;

        }

        f34(v12, a10, F0);

        return 4096;

    }

    f19(v18);

    return v2;

}

f8();

f8();

%OptimizeFunctionOnNextCall(f8);

f8();