
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = 8.035015029649543;

v4--;

let v7 = -9223372036854775807n;

v7--;

const v14 = /abc|defxyz{1,}?Cxyz{0,1}\x01/udg;

try { Date.parse(6345); } catch (e) {}

new Uint8ClampedArray(v4, v14, -1.0);

function F19(a21, a22) {

    if (!new.target) { throw 'must be called with new'; }

    try { this(this, Date); } catch (e) {}

    const v24 = a22 ?? a22;

    v24 ?? v24;

}

new F19();

const v28 = new Uint16Array();

v28.entries();

function f30() {

    function f31(a32, a33, a34) {

        a34 ?? a34;

        return arguments;

    }

    f31.arguments = f31;

    const v37 = f31();

    const t23 = v37.callee;

    new t23(f31, F19, f31);

    v37.e = v37;

    for (let v41 = 0; v41 < 5; v41++) {

        Math.g = Math;

        const v45 = -Math.pow(Uint8Array, v28);

        v45 >>> v45;

        let v47 = v41++;

        v47--;

        Math.abs();

        class C52 {

        }

        const v53 = new BigUint64Array(v37);

        try { v53.toString(); } catch (e) {}

        const v55 = v53[200];

        v55 ?? v55;

    }

    return v37;

}

f30();

const v59 = f30().e;

v59.length = v59;

const v62 = this.DisposableStack.prototype;

try { v62.dispose(); } catch (e) {}

f30();