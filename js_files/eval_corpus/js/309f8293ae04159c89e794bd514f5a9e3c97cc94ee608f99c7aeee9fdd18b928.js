
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array();

new Float32Array();

const v7 = [5.0,-3.2768578788399623,9.676660366354276e+307,-5.0,0.3211966357638052,0.7603320987122528];

function f10(a11, a12) {

}

function f13() {

    function f14(a15) {

    }

    const v16 = [4,-61572,9,1957989437,1073741824,128,-2];

    function f17() {

        function F20(a22, a23) {

            if (!new.target) { throw 'must be called with new'; }

        }

        const v24 = new F20(1e-15, 127n);

        try {

            v24.trimEnd();

        } catch(e26) {

            e26.stack;

        }

        function F28(a30, a31, a32) {

            if (!new.target) { throw 'must be called with new'; }

            a32--;

            [Float32Array];

        }

        new F28(Float32Array, v24, v24);

        class C39 {

            static #valueOf(a41) {

                String = a41;

                let v43 = WebAssembly.JSTag;

            }

            1 = 4746;

            static ["FT2X"];

            static #b = 4746;

            [0.1592189674665856] = 0.1592189674665856;

            static h;

            c;

        }

        C39.prototype = C39;

        const v44 = new C39();

        const v45 = v44 !== 4746;

        !v45;

        return v45;

    }

    v16[Symbol.toPrimitive] = f17;

    try { v16(); } catch (e) {}

    Uint8ClampedArray.b = "boolean";

    v7[v16];

    const v51 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;

    v51.length = v51;

    try { v51.toPrecision(); } catch (e) {}

    const v53 = [];

    const v56 = {

        valueOf(a55) {

            %VerifyType(v53);

        },

    };

    function f57(a58, a59) {

    }

    for (let v61 = 0; v61 < 5; v61++) {

        const v62 = /Aa|bc/mdi;

        function f63(a64, a65) {

        }

        v62.constructor = f63;

        v62.toString = Date;

        v62.test();

        v62.e = f57;

        class C68 extends WeakMap {

        }

        [v16];

    }

}

f13();

f13();

%OptimizeMaglevOnNextCall(f13);

f13();