
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();

Uint16Array.prototype = Uint16Array;

const v4 = new Uint16Array(128);

function f5(a6, a7) {

    try { v1.has(a6); } catch (e) {}

    let v10 = 1e-15;

    v10--;

    return Math.log1p(v10);

}

v4.constructor = f5;

const v13 = v4?.constructor;

let v14;

try { v14 = new v13(v4, v1, v1); } catch (e) {}

const v15 = v14?.__lookupGetter__;

try { new v15(v14); } catch (e) {}

1024 - 1024;

1024 >> 1024;

new Int8Array(1024);

!(4096 != 4096);

new Float32Array(4096);

const v28 = 3.0 - 3.0;

v28 != v28;

const v31 = [-386227.1183767478,-0.0,0.9818677224111197,0.3167377231677103,0.2509911995920301,1000000000000.0,-361848.45011666813,-1000000.0,1000000.0,-340595.018144364];

const v32 = [];

v32[Symbol.toPrimitive] = f5;

for (let v35 = 0; v35 < 100; v35++) {

    undefined ?? undefined;

    const v66 = {

        [v32]: 3.0,

        d: v31,

        ...v32,

        valueOf() {

            this.reverse = Uint16Array;

            let v39;

            try { v39 = this.reverse(); } catch (e) {}

            v39 ?? v39;

            function f43() {

                const v44 = [536870912,4];

                try { Math.expm1(6.809690776979981); } catch (e) {}

                Math.f = Math;

                let v47 = ~v44;

                v47++;

                let v49 = 0;

                do {

                    const t12 = 6.809690776979981;

                    t12[2] = 6.809690776979981;

                    v47 += 127;

                    Math.f = v49;

                    const v50 = v49++;

                    v50 >= v50;

                    const v52 = v50 + v50;

                    v52 >>> v52;

                } while ((() => {

                        1 > 1;

                        const v56 = v49 < 1;

                        v56 || v56;

                        return v56;

                    })())

            }

            f43.toString = f5;

            f43();

            f43();

            const v60 = f43();

            v60 ?? v60;

            try { ("dNd").valueOf(); } catch (e) {}

            let v64;

            try { v64 = ("dNd").match(f43); } catch (e) {}

            v64 ?? v64;

        },

    };

    const v67 = v66.valueOf(v66, v66);

    const v68 = v67 ?? v67;

    v68 ?? v68;

}