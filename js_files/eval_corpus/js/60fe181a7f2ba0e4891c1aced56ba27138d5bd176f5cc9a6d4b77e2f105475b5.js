
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];

function f4() {

    for (let v5 = 0; v5 < 5; v5++) {

        const v6 = v5 <= v5;

        const v7 = v6 || v6;

        v7 && v7;

        const v9 = v5 >>> v5;

        v9 + v9;

        const v11 = v5 >> v5;

        v11 | v11;

    }

    const v13 = delete Symbol[v0];

    const v14 = v13 || v13;

    let v15;

    try { v15 = Date.parse(v14); } catch (e) {}

    v15 >>> v15;

    const v17 = Date();

    const v18 = v17.setFullYear;

    let v19;

    try { v19 = v18(v17); } catch (e) {}

    const v20 = v19 ?? v19;

    v20 ?? v20;

    class C23 {

    }

    const v24 = new C23();

    const t25 = v24.constructor;

    new t25();

    const t27 = v24.constructor;

    const v28 = new t27();

    const v29 = v24.toString();

    let v30;

    try { v30 = v29.search(); } catch (e) {}

    const v31 = v24.constructor;

    const v32 = v31.name;

    let v33;

    try { v33 = v32.valueOf(); } catch (e) {}

    const v35 = new v31(v33.blink());

    const v36 = v35.constructor;

    new v36(v30, v17, Date, v36, Symbol);

    const v38 = v35.constructor;

    const v39 = new v38(v38, Symbol, v17);

    const v40 = v39.constructor;

    new v40();

    const v42 = new C23();

    const t44 = v42.constructor;

    new t44();

    const t46 = v42.constructor;

    const v46 = new t46();

    const v47 = v46.constructor;

    const v48 = new v47();

    const t50 = v48.constructor;

    new t50();

    const v51 = v42.constructor;

    v51.g = v51;

    const v52 = new C23();

    const t55 = v52.constructor;

    const v54 = new t55();

    const t57 = v54.constructor;

    new t57();

    const v57 = [,,,,,];

    const v58 = v57.forEach;

    try { v58(); } catch (e) {}

    const v60 = v57.concat();

    try { v60.some(v28); } catch (e) {}

    let v62;

    try { v62 = v60.concat(); } catch (e) {}

    v62[1];

    const v64 = Reflect.construct(Date, v57);

    let v65;

    try { v65 = v64.setFullYear(undefined, undefined, v42); } catch (e) {}

    v65 % v65;

    const v67 = v64.getUTCMinutes();

    const v68 = v67 & v67;

    v68 > v68;

    const v70 = v67 >> v67;

    v70 | v70;

    let v73 = 1;

    const v74 = v73--;

    v74 >>> v74;

    const v76 = new Uint8ClampedArray();

    let v77 = v76.lastIndexOf(v40, v47);

    v77--;

    const v79 = {};

    const v80 = Symbol.toPrimitive;

    const v81 = v80.description;

    try { v81.blink(v40, v33, undefined, v54, Date); } catch (e) {}

    v80.description;

    const v84 = Symbol.for(v77);

    v84.description;

    v84.description;

    function f87() {

        return v29;

    }

    const v88 = f87.bind();

    v88.name = v88;

    function f89(a90) {

        return a90;

    }

    f89.g = f89;

    return v0;

}

f4();

f4();

%OptimizeMaglevOnNextCall(f4);

f4();