
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1024,13,129,9,-21436,128];

const v1 = [7];

const v2 = [12];

function F3(a5) {

    if (!new.target) { throw 'must be called with new'; }

    this.e = v1;

    this.e = a5;

    this.h = v1;

}

new F3(v2);

new Int8Array(13215299);

function f10() {

    const v19 = {

        m(a12, a13) {

            gc({ type: "minor" });

            const v18 = %WasmStruct();

            return f10;

        },

    };

    const v21 = v19.m().arguments;

    v21.b = v21;

    v21.b = v21;

    return Int8Array;

}

f10();

new F3(v2);

const v24 = new F3(v0);

const v28 = [1073741824,1803843927,10939];

[65536];

const v30 = [257,-18949,10000,65535,-268435456,-2836];

function f32() {

    function f33() {

        const v35 = Symbol.dispose;

        const v37 = {

            [v35]() {

            },

        };

        using v38 = v37;

        function f39(a40) {

            return f39;

        }

        f39 * 23588;

        return f33;

    }

    f33();

    f33();

    %OptimizeMaglevOnNextCall(f33);

    f33();

    let v47 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];

    const v49 = new ArrayBuffer();

    const v51 = new DataView(v49);

    for (let v52 = 0; v52 < 5; v52++) {

        v47++;

    }

    try { v51.setInt8(1, 647512162n, v47); } catch (e) {}

    return 647512162n;

}

f32();

f32();

%OptimizeMaglevOnNextCall(f32);

f32();

const v58 = [v2,v30,v24,v28,v30];

[[v2,v1,v28,v58,"boolean"],v58,v1,"boolean",v28];

try { this.externalizeString("ownKeys"); } catch (e) {}