
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    function f7() {

        return Int16Array;

    }

    const v8 = f7();

    f7();

    const v10 = f7();

    Map();

    const t4 = "byteOffset";

    t4[9] = "byteOffset";

    function F14(a16, a17) {

        if (!new.target) { throw 'must be called with new'; }

    }

    new F14();

    const v19 = a3();

    function F20(a22) {

        if (!new.target) { throw 'must be called with new'; }

    }

    class C23 extends F20 {

    }

    try { C23(); } catch (e) {}

    const v25 = v19.__defineGetter__;

    v25(v10, v8);

    function f27() {

    }

    const v28 = f27();

    v28.f = v28;

    const v29 = [-750.2644733542634];

    const v30 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];

    const v31 = [252245.25675469032,0.19487548234702645];

    function f32(a33, a34) {

        const v35 = { [v29]: v29, [v30]: a34, b: v31 };

        return a33;

    }

    const v36 = f32(v30);

    const v37 = f32();

    v37[1] = v37;

    const v38 = f32(v29, v30);

    function f39(a40, a41) {

        a40.flatMap(v38);

    }

    f39(v30, v36);

    f39(v30, v38);

    class C45 {

        #m(a47, a48) {

        }

    }

    new C45();

    function f50(a51, a52, a53, a54) {

        return f50;

    }

    f50.arguments;

    const v56 = f50();

    try { v56(v37, -2406, v36, Int16Array); } catch (e) {}

    const v58 = [-2.220446049250313e-16];

    const t55 = {};

    t55.b = -1353212514n;

    const t57 = {};

    t57.c = v58;

    let v62 = "bigint";

    v62--;

    const v64 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];

    function F65(a67, a68) {

        if (!new.target) { throw 'must be called with new'; }

    }

    new F65(v64);

    const v70 = f27();

    v70.b = v70;

    const v71 = f27();

    const v72 = v71[3];

    v72[0] = v72;

    const v73 = [3,13,-536870912,6,512,-268435456];

    const v74 = v73.keys;

    try { v74(); } catch (e) {}

    v73[1894];

    [1073741823,1073741825,-46433,-1981471400,8,150907829,6];

    v71[65535];

    function f80(a81, a82, a83) {

        return Int16Array;

    }

    f80(v38, f50, f2);

    function f85(a86, a87, a88, a89) {

    }

    f85();

    function f91(a92) {

        return a92;

    }

    this.onmessage = f91;

    return v25;

}

new Worker(f2, { type: "function" });