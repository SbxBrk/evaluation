
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f2(a3, a4, a5) {

        function f6() {

            function f7(a8, a9, a10) {

                function f11() {

                    return f11;

                }

                class C12 extends f11 {

                    #p(a14) {

                    }

                }

                [];

                const v17 = ArrayBuffer();

                try { v17.slice(); } catch (e) {}

                C12();

                try { C12(); } catch (e) {}

                return ArrayBuffer;

            }

            f7(a3, f7, f7);

            function f23() {

                return f6;

            }

            function f24(a25) {

                return a25;

            }

            const v26 = f24(f2);

            function f27(a28, a29, a30) {

                let v31;

                try { v31 = a30(a3, f24); } catch (e) {}

                const v51 = {

                    [a28](a33, a34) {

                    },

                    p(a36, a37) {

                        return v31;

                    },

                    p(a39, a40) {

                        return a30;

                    },

                    [v26](a42, a43, a44) {

                    },

                    set h(a46) {

                    },

                    ["object"](a48, a49) {

                    },

                    get a() {

                        return f24;

                    },

                };

                try { v51.includes(); } catch (e) {}

                class C53 {

                }

                C53();

                function F55() {

                    if (!new.target) { throw 'must be called with new'; }

                }

                ("b").trimEnd();

                try { ("b").indexOf(a29); } catch (e) {}

                class C60 extends F55 {

                    toString(a62, a63, a64, a65) {

                    }

                    set a(a67) {

                    }

                }

                function f68(a69, a70, a71) {

                    const v73 = {

                        get e() {

                            return a69;

                        },

                    };

                    return a70;

                }

                f68();

                C53();

                const v76 = C53();

                function F77(a79, a80) {

                    if (!new.target) { throw 'must be called with new'; }

                }

                try { F77(v76, f23); } catch (e) {}

                return f2;

            }

            f27();

            function f83() {

                function f84() {

                    const v85 = /(ab)/dvs;

                    try { v85.compile(); } catch (e) {}

                    /b(x)(x)(x)\3/mvi;

                    function f88() {

                        function f89(a90) {

                            return f83;

                        }

                        return f89;

                    }

                    const v91 = f88();

                    v91 || v91;

                    return f84;

                }

                function f93(a94, a95) {

                    return C0;

                }

                function f96(a97, a98, a99) {

                    return f6;

                }

                return a4;

            }

            const v100 = f83();

            function f101(a102, a103) {

                %OptimizeFunctionOnNextCall(v100);

                return a4;

            }

            for (const v105 in "2") {

                try {

                } catch(e106) {

                } finally {

                }

            }

            return C0;

        }

        ("p").search(f6);

        return f2;

    }

    const v111 = { type: "function" };

    const v112 = new Worker(f2, v111);

    v112.getMessage();

    return v111;

}

C0.constructor = f1;

const v114 = C0.constructor;

v114(v114, v114, v114, f1, C0);