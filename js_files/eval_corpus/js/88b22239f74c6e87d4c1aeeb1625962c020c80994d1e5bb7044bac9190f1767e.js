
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

                    return f1;

                }

                class C12 extends f11 {

                    #p(a14) {

                    }

                }

                C12();

                try { C12(); } catch (e) {}

                return f11;

            }

            const v18 = /on(?:a+)*ic\P{gc=Decimal_Number}a\SSa*b|c/mudy;

            const v19 = /(?=.)/iy;

            function f21() {

                function f22() {

                    [536870912,4];

                    const v24 = /(ab)/dvs;

                    try { v24.compile(v18, v24); } catch (e) {}

                    /1K[\x01]/vsg;

                    /b(x)(x)(x)\3/mvi;

                    Uint32Array.e = Uint32Array;

                    const v30 = Uint32Array();

                    try { v30.entries(); } catch (e) {}

                    v30[0] = v30;

                    try { Uint8ClampedArray(v19, 4, 4); } catch (e) {}

                    Uint8ClampedArray(4);

                    let v36 = 252;

                    v36--;

                    v36--;

                    Uint32Array.prototype = Uint32Array;

                    new Uint32Array(v36);

                    try { Int8Array("number", "number", v18); } catch (e) {}

                    let v42;

                    try { v42 = new Int8Array(9, Uint32Array, Uint32Array); } catch (e) {}

                    const v43 = v42?.constructor;

                    try { v43(f22, f22, v42); } catch (e) {}

                    function f45() {

                        function f46(a47) {

                            return a47;

                        }

                        f46(f45);

                        ("1073741823").localeCompare(v42);

                    }

                    f45();

                    const v52 = f45();

                    v52 ?? v52;

                    f45();

                    %OptimizeMaglevOnNextCall(f45);

                    let v55 = f45();

                    const v56 = v55 === v55;

                    v56 || v56;

                    v55--;

                }

                f22();

                f22();

                %OptimizeMaglevOnNextCall(f22);

                f22();

                return f21;

            }

            const v62 = f21();

            /\u{12345}\u{23456}/dvi;

            function f65(a66, a67) {

                %OptimizeFunctionOnNextCall(v62);

            }

            class C68 extends Set {

            }

            for (const v70 in "2") {

                try {

                } catch(e71) {

                } finally {

                }

            }

        }

        for (let v72 = 0; v72 < 5; v72++) {

            ("p").search(f6);

        }

    }

    const v78 = new Worker(f2, { type: "function" });

    v78.getMessage();

}

C0.constructor = f1;

const t87 = C0.constructor;

t87();