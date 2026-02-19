
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1e-15,-9.769855978811934,-630.4434408530644,-1.0,-0.0];

const t1 = [-562044.6519568139,4.0,5.0,-7.620652572820408e+307];

t1[4] = v0;

const v2 = [-45.681433574940456,9.754883328717212e+307,4.0,-5.0,-680.71653829725,9.373540931135274];

v2[49] = v0;

function F3(a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

    function f7() {

        this[a6];

        class C9 {

            constructor(a11) {

                try {

                    super.o();

                } catch(e13) {

                }

            }

        }

        function f14() {

            for (let v15 = 0; v15 < 5; v15++) {

                new C9(v15);

            }

            return f14;

        }

        f14();

        return a6;

    }

    this.toString = f7;

    this.c = a6;

}

const v18 = new F3(v0, v0);

Object.defineProperty(v18, "b", { value: F3 });

function f19(a20, a21) {

}

F3[Symbol] = f19;

function f23() {

}

function f24() {

    function f25(a26) {

    }

    f25[Symbol] = f25;

    return f25;

}

let v29;

try { v29 = ("f").link(F3); } catch (e) {}

("13")[1];

const v34 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];

function f35() {

    return f23;

}

Object.defineProperty(v34, "toString", { configurable: true, enumerable: true, get: f35 });

try { v34.reduce(F3); } catch (e) {}

function f37() {

    function f39() {

    }

    try { f39.forEach(f35); } catch (e) {}

    class C41 {

        static n(a43, a44) {

            a44.arguments = a44;

        }

    }

    const v45 = Symbol.dispose;

    const v47 = {

        value: BigInt64Array,

        [v45]() {

            return this;

        },

    };

    using v48 = v47;

    const v50 = [4,-61572,9,1957989437,1073741824,128,-2];

    const v52 = 4294967296 === 4294967296;

    const v53 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];

    const v54 = v53.fill;

    v54.a = v54;

    const v55 = v54.call(4294967296);

    function f56(a57, a58) {

        const v59 = {};

        const v61 = Symbol.dispose;

        const v63 = {

            value: v59,

            [v61]() {

                return f37;

            },

        };

        using v64 = v63;

        v59.a = v48;

        const v65 = {};

        v65.a = v48;

        v65.e = a57;

        const v66 = {};

        v66.a = v48;

        v66.e = a57;

        v66.h = v53;

        const v67 = {};

        v67.a = v48;

        v67.e = a57;

        v67.d = a57;

        return v0;

    }

    v55.valueOf = f56;

    let v68;

    try { v68 = v55.valueOf(); } catch (e) {}

    let v69;

    try { v69 = v55.toPrecision(v34); } catch (e) {}

    const v70 = v69 ?? v69;

    for (let v71 = 0; v71 < 5; v71++) {

        const v72 = %WasmStruct();

        try {

            new Uint8ClampedArray(54109);

            v2.push(v53, v68, v71);

        } catch(e79) {

        }

        const v80 = v71 >>> v71;

        const v81 = %WasmArray();

        v54.e **= -163530867;

        try { v0.indexOf(v70, -163530867); } catch (e) {}

        Symbol("13");

        [v52,v29,...v53];

        v80 % v80;

        const v86 = v50[v71];

        v86 - v86;

        [v86,-163530867];

        const v90 = new Float64Array();

        const v94 = 536870889n + 536870889n;

        const v96 = [-58284,14,-1073741824,7947,-1,255];

        let v97;

        try { v97 = v96.toSpliced(); } catch (e) {}

        function F98(a100, a101, a102) {

            if (!new.target) { throw 'must be called with new'; }

            const v103 = a102?.entries;

            try { v103(Uint32Array, v94, 257, v103, v90); } catch (e) {}

            this.c = v97;

        }

    }

    return v55;

}

f37();

f37();

%OptimizeMaglevOnNextCall(f37);

f37();