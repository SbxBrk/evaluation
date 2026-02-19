
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v4 = {

        [484.1165842997725]: 5.0,

        d: 5.0,

        ..."c",

        ["c"]: 484.1165842997725,

        g: "c",

        b: 484.1165842997725,

        f: "c",

        [5.0]: 484.1165842997725,

        a: "c",

        c: f0,

    };

    return v4;

}

const v5 = f0();

const v6 = f0();

const v7 = f0();

const v8 = /\p{Script_Extensions=Greek}o6foo[z]*/mug;

/(a\1)/mui;

const v10 = /M(x)(x)(x)\1mxyz?/udgy;

function f11() {

    return v10;

}

const v14 = new Uint32Array(518);

function f15() {

    v14[416] = v14;

    const v18 = new Int8Array(1354);

    v18[655];

    v18[1269] = v18;

    return f15;

}

const v20 = f15();

function F21(a23, a24) {

    if (!new.target) { throw 'must be called with new'; }

    this.c = f0;

    this.f = v8;

}

new F21(v6, v5);

let v26 = new F21(v5, v5);

new F21(v5, v7);

function f28() {

    try { v10.exec(v5); } catch (e) {}

    v26[3] = f28;

    new Float64Array(2812);

    const v35 = new Int16Array(3);

    new Float32Array(4);

    function f40(a41) {

        return a41;

    }

    const v42 = [4,-61572,9,1957989437,1073741824,128,-2];

    const v43 = [-350930322,142083992,18617,-4294967297,-1155902319];

    v43["indexOf"](v43, "indexOf");

    class C46 {

        #a;

    }

    class C47 extends C46 {

    }

    function f48() {

        new C47();

        return f48;

    }

    const v50 = f48();

    const v51 = /\u{12345}\u{23456}/dvi;

    function f52(a53, a54) {

        %OptimizeFunctionOnNextCall(v50);

        v50();

    }

    v51.toString = f52;

    v42[2] = v42;

    const v57 = Symbol.toPrimitive;

    const v58 = [2.2250738585072014e-308,793.9824270350955,3.0,533.4726763224139,823.6466227318554,-96.99017659045751,-1000.0,-2.8891783132955816e+307];

    const v59 = [-4,-9223372036854775807,65535,-46060,512];

    function f61(a62, a63, a64) {

        for (const v65 in v58) {

            v59[a64];

        }

        return BigUint64Array;

    }

    const v67 = v57.description;

    v42[v57] = f40;

    function f68() {

        const v71 = {};

        let v73 = 10;

        for ((() => {

                v26.f = v35;

                v26 = v7;

            })();

            v73--;

            ) {

            const t90 = "I";

            delete t90[9];

            ("255").normalize();

        }

        function F81(a83, a84) {

            if (!new.target) { throw 'must be called with new'; }

            ~(a84 << a84);

        }

        new F81(1e-15, 127n);

        return v67;

    }

    const v88 = Symbol.toPrimitive;

    v42[v88] = f68;

    let v89;

    try { v89 = v42(); } catch (e) {}

    const v90 = v89 ?? v89;

    const v92 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];

    const v93 = v92.fill;

    v93.bind(f28, v90, f28, v67, f28);

    const v95 = v93.call(4294967296);

    const v96 = v95.toLocaleString();

    try { v96.toWellFormed(v88, f28); } catch (e) {}

    const v98 = v95.toPrecision();

    v98 ?? v98;

    const v102 = {

        valueOf(a101) {

            return a101;

        },

    };

    const v103 = v8.valueOf();

    v103 ?? v103;

    function f105(a106, a107) {

        return v92;

    }

    const v108 = f105();

    const v110 = Date.UTC();

    const v111 = v110 / v110;

    for (let v112 = 0; v112 < 5; v112++) {

        const v113 = v42[v112];

        const v114 = v113 / v113;

        v114 >>> v114;

        const v116 = /Aa|bc/mdi;

        function f117(a118, a119) {

            return v57;

        }

        v116.constructor = f117;

        v116.toString = Date;

        v116.test(v116);

        const v121 = v116.constructor;

        function f122() {

            return f122;

        }

        const v123 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];

        Object.defineProperty(v123, Symbol.toPrimitive, { writable: true, enumerable: true, value: f122 });

        function f126(a127, a128) {

            a127[Symbol.toPrimitive] = Symbol;

            a127[16] = a127;

            return v123;

        }

        class C130 {

            constructor(a132, a133) {

                this.e(v123);

                this.e(a132);

                %OptimizeFunctionOnNextCall(f126);

            }

            e = f126;

        }

        for (let v136 = 0; v136 < 5; v136++) {

            const v137 = [4096,13,1024,129,1199911847,10,-11,9];

            function f138(a139) {

                return a139;

            }

            v137[Symbol.toPrimitive] = f138;

        }

        v121.e = v108;

        v121.e = v20;

        class C142 extends WeakMap {

        }

        try { new C142(); } catch (e) {}

        const v144 = [v113,-163530867,v113];

        const v145 = v144?.copyWithin;

        try { new v145(v113, v113); } catch (e) {}

        v144[1] = v144;

    }

    return v111;

}

f28();

f28();

%OptimizeMaglevOnNextCall(f28);

f28();