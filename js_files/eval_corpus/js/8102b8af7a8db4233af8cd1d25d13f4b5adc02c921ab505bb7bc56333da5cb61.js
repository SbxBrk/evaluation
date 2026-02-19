
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();

new Date();

new Int16Array(7);

new Float32Array(8);

new Uint32Array(6);

class C13 {

    toString(a15, a16, a17) {

        Math.ceil(Int16Array);

        Math.cos(Int16Array);

        const v22 = 6 ** 6;

        Math.tan(-5432);

        v22 % -5432;

        return this;

    }

    #c = Uint32Array;

    [Uint32Array] = Float32Array;

    static [7];

    static 9 = Date;

}

new C13();

new C13();

new C13();

new BigUint64Array();

new Float32Array();

const v35 = [5.0,-3.2768578788399623,9.676660366354276e+307,-5.0,0.3211966357638052,0.7603320987122528];

function f38(a39, a40) {

}

function f41() {

    function f42(a43) {

    }

    const v44 = [4,-61572,9,1957989437,1073741824,128,-2];

    function f45() {

        function F48(a50, a51) {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v52 = new F48(1e-15, 127n);

        try {

            v52.trimEnd();

        } catch(e54) {

            e54.stack;

        }

        function F56(a58, a59, a60) {

            if (!new.target) { throw 'must be called with new'; }

            a60--;

            [Float32Array];

        }

        new F56(Float32Array, v52, v52);

        class C67 {

            static #valueOf(a69) {

                function f73(a74, a75, a76) {

                    const v81 = {

                        g: a76,

                        f: -1,

                        c: -1,

                        __proto__: a74,

                        b: a75,

                        [a74]: -6,

                        [a76](a78, a79, a80) {

                        },

                    };

                    return v81;

                }

                f73(-3.411894868854257, -1, -3.411894868854257);

                String = a69;

                let v84 = WebAssembly.JSTag;

            }

            1 = 4746;

            static ["FT2X"];

            static #b = 4746;

            [0.1592189674665856] = 0.1592189674665856;

            static h;

            c;

        }

        C67.prototype = C67;

        const v85 = new C67();

        const v86 = v85 !== 4746;

        !v86;

        return v86;

    }

    v44[Symbol.toPrimitive] = f45;

    try { v44(); } catch (e) {}

    Uint8ClampedArray.b = "boolean";

    v35[v44];

    const v92 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;

    v92.length = v92;

    try { v92.toPrecision(); } catch (e) {}

    const v94 = [];

    const v97 = {

        valueOf(a96) {

            %VerifyType(v94);

        },

    };

    function f98(a99, a100) {

    }

    const v102 = new Uint32Array();

    const v103 = { ...v102 };

    for (let v105 = 0; v105 < 5; v105++) {

        const v106 = /Aa|bc/mdi;

        function f107(a108, a109) {

        }

        v106.constructor = f107;

        v106.toString = Date;

        v106.test();

        v106.e = f98;

        class C112 extends WeakMap {

            o(a114) {

                const t106 = "boolean";

                t106[this] **= a114;

            }

            static {

                eval("");

            }

        }

        [v44];

    }

}

f41();

f41();

%OptimizeMaglevOnNextCall(f41);

f41();