
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];

function f3() {

    for (let v4 = 0; v4 < 5; v4++) {

        const v5 = v4 <= v4;

        const v6 = v5 || v5;

        v6 && v6;

        const v8 = v4 >>> v4;

        v8 + v8;

    }

    const v10 = delete Symbol[v0];

    const v11 = v10 || v10;

    let v12;

    try { v12 = Date.parse(v11); } catch (e) {}

    v12 >>> v12;

    const v14 = Date();

    const v15 = v14.setFullYear;

    let v16;

    try { v16 = v15(); } catch (e) {}

    const v17 = v16 ?? v16;

    v17 ?? v17;

    class C20 {

    }

    const v21 = new C20();

    const v22 = v21.constructor;

    new v22();

    const v24 = [0.47449828759740453];

    const v25 = { __proto__: v24 };

    const v27 = new Float64Array(v24, v22, v17);

    for (const v28 in v27) {

    }

    const t30 = v21.constructor;

    const v30 = new t30();

    const v31 = v21.toString(v24);

    const v32 = v31.search(v31, Symbol);

    const v33 = v21.constructor;

    const v34 = v33.name;

    let v35;

    try { v35 = v34.valueOf(); } catch (e) {}

    const v36 = new v33();

    const t39 = v36.constructor;

    new t39(v32);

    const v39 = v36.constructor;

    const v40 = new v39(v39, Symbol, v14);

    const v41 = v40.constructor;

    const v42 = new C20();

    const t45 = v42.constructor;

    new t45(f3, Reflect);

    const v45 = v42.constructor;

    const v46 = new v45();

    const v47 = v46.constructor;

    const v48 = new v47(v47, v21, v30);

    const t51 = v48.constructor;

    new t51();

    const v51 = v42.constructor;

    v51.g = v51;

    const v52 = new C20();

    const t56 = v52.constructor;

    const v54 = new t56();

    const t58 = v54.constructor;

    new t58();

    const v57 = [v10,v10,v10,v10,v10];

    const v58 = v57.forEach;

    try { v58(); } catch (e) {}

    const v60 = v57.concat();

    try { v60.some(v30); } catch (e) {}

    let v62;

    try { v62 = v60.concat(); } catch (e) {}

    v62[1];

    const v64 = Reflect.construct(Date, v57);

    const v65 = v64.setFullYear(v45, v0);

    v65 % v65;

    const v67 = v64.getUTCMinutes();

    const v68 = v67 & v67;

    v68 > v68;

    const v70 = v67 >> v67;

    v70 | v70;

    let v73 = 1;

    const v74 = v73--;

    const v76 = new Uint8ClampedArray(v74 >>> v74, v62, v73);

    const v77 = v76.lastIndexOf();

    const v78 = {};

    const v79 = Symbol.toPrimitive;

    const v80 = v79.description;

    try { v80.blink(v41, v35); } catch (e) {}

    v79.description;

    const v83 = Symbol.for(v77);

    v83.description;

    v83.description;

    function f86() {

        return v31;

    }

    const v87 = f86.bind();

    v87.name = v87;

    function f88(a89) {

    }

    f88.g = f88;

    return v0;

}

f3();

f3();

%OptimizeMaglevOnNextCall(f3);

f3();