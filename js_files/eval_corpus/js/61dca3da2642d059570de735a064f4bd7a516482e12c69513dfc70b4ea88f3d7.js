
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

    }

    const v5 = f4();

    const v6 = f4();

    const v7 = a1();

    const v8 = a1.__defineGetter__;

    v8(v6, v5);

    function f10() {

    }

    const v11 = f10();

    v11.f = v11;

    const v12 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];

    function f13(a14, a15) {

        return a14;

    }

    const v16 = f13();

    const v17 = v8(f0, f0, f0, v16);

    function f18(a19, a20) {

        return a20;

    }

    f18(v12, v16);

    class C22 {

    }

    function f23(a24, a25, a26, a27) {

        return a27;

    }

    const t27 = f23(f4, f0, f13, f0);

    t27();

    const v30 = [-2.220446049250313e-16];

    const v31 = {};

    const v32 = {};

    v32.c = v30;

    const v33 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];

    function F34(a36, a37) {

        if (!new.target) { throw 'must be called with new'; }

    }

    a2(v33);

    const v39 = f10();

    v39.b = v39;

    const v40 = f10();

    const v41 = v40[3];

    v41[0] = v41;

    const v42 = [3,13,-536870912,6,512,-268435456];

    const v43 = v42.keys;

    v42[1];

    const v46 = v40[65535];

    v46.d = v46;

    const v47 = /\u0060/mdvs;

    f0();

    const t48 = v43.constructor;

    const v50 = t48();

    function f52(a53, a54, a55) {

        return a55;

    }

    f52(v16, v32, f23);

    const t55 = Uint16Array();

    const v58 = t55(v47);

    v17([]);

    let v61 = 4096;

    v61--;

    const v63 = v61 % v58;

    v63 * v63;

    v50.length;

    const v67 = Uint8Array.length;

    v67 ^ v67;

    const v70 = 55 >> 55;

    v70 * v70;

    const t67 = v7.findLastIndex;

    const v73 = t67(f0, v61, f0);

    v73 ?? v73;

    return v61;

}

new Worker(f0, { type: "function" });