
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

function F1() {

    if (!new.target) { throw 'must be called with new'; }

}

new F1();

Array();

new BigInt64Array(188);

const v10 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];

function f14() {

    for (let v15 = 0; v15 < 5; v15++) {

        const v16 = v15 <= v15;

        const v17 = v16 || v16;

        Math.abs(5);

        function f22() {

            return f22;

        }

        f22();

        v17 && v17;

        const v25 = v15 >>> v15;

        v25 + v25;

    }

    const v27 = delete Symbol[v10];

    const v28 = v27 || v27;

    let v29;

    try { v29 = Date.parse(v28); } catch (e) {}

    v29 >>> v29;

    const v31 = Date();

    const v32 = v31.setFullYear;

    let v33;

    try { v33 = v32(); } catch (e) {}

    v33 ?? v33;

    const v35 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));

    v35 << v10;

    class C38 {

    }

    const v39 = new C38();

    const t46 = v39.constructor;

    new t46();

    const t48 = v39.constructor;

    new t48();

    const v44 = v39.toString();

    let v45;

    try { v45 = v44.search(); } catch (e) {}

    const v46 = v39.constructor;

    const v47 = v46.name;

    let v48;

    try { v48 = v47.valueOf(); } catch (e) {}

    const v49 = new v46();

    const t58 = v49.constructor;

    new t58(v45, v31, Date);

    const v52 = v49.constructor;

    const v53 = new v52(v52);

    const v54 = v53.constructor;

    new v54();

    const v56 = new C38();

    const t65 = v56.constructor;

    new t65();

    const t67 = v56.constructor;

    const v60 = new t67();

    const v61 = v60.constructor;

    const v62 = [-4.237862728346893];

    const v63 = [-1e-15,-4.330929259182568,820.1156307580575,-0.0,0.5570433527999168];

    function F64(a66, a67) {

        if (!new.target) { throw 'must be called with new'; }

        this.e = v63;

    }

    new F64(v62);

    const v69 = new v61();

    const t78 = v69.constructor;

    new t78();

    const v72 = v56.constructor;

    v72.g = v72;

    const v73 = new C38();

    const t83 = v73.constructor;

    const v75 = new t83();

    const t85 = v75.constructor;

    new t85();

    const v78 = [,,,];

    v78.forEach;

    v78.concat();

    const v81 = Reflect.construct(Date, v78);

    let v82;

    try { v82 = v81.setFullYear(undefined); } catch (e) {}

    v82 % v82;

    const v84 = v81.getUTCMinutes();

    const v85 = v84 & v84;

    v85 > v85;

    const v87 = v84 >> v84;

    v87 | v87;

    let v90 = 1;

    const v91 = v90--;

    v91 >>> v91;

    const v93 = new Uint8ClampedArray();

    let v94 = v93.lastIndexOf(v54, v61);

    v94--;

    const v96 = {};

    const v97 = Symbol.toPrimitive;

    const v98 = v97.description;

    try { v98.blink(v54, v48, undefined, v75, Date); } catch (e) {}

    v97.description;

    const v101 = Symbol.for();

    v101.description;

    v101.description;

    function f104() {

    }

    const v105 = f104.bind();

    v105.name = v105;

    function f106(a107) {

    }

    const v108 = new Date();

    v108.toLocaleString();

    new Uint32Array();

    function f113() {

    }

    f113();

    f106.g = f106;

    return v10;

}

f14();

f14();

%OptimizeMaglevOnNextCall(f14);

f14();