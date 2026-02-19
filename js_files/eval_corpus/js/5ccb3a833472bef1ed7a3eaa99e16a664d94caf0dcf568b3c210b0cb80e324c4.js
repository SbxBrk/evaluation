
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #e;

    m(a5) {

        new Proxy(a5, {});

        1.7976931348623157e+308 === 1.7976931348623157e+308;

        const t4 = (13n).constructor;

        t4(13n);

        const t6 = [1.2644270991762465e+308,-1.0,-2.0,-8.49944865618524e+307,-2.3193945613755566e+307,0.33603133448768363,2.0];

        t6.length = 1;

        return 1.7976931348623157e+308;

    }

    static 2541740114;

    #b = 1.7976931348623157e+308;

}

const v15 = new C3();

const v16 = new C3();

const v17 = new C3();

gc();

function F20(a22, a23, a24) {

    if (!new.target) { throw 'must be called with new'; }

    delete Int8Array.length;

}

function F27(a29, a30, a31, a32) {

    if (!new.target) { throw 'must be called with new'; }

    this.g = 1.7976931348623157e+308;

    this.b = a31;

    Array();

    const v36 = new WeakMap();

    function f37() {

        v36["set"](("set").match());

        return f37;

    }

    f37();

}

const v42 = new F27(v17, v16, v16, v15);

new F27(v16, v42, v42, v15);

new F27(v17, F27, -2000255226, v17);

new Float32Array([-5.0,0.37698796410260504,-1000000000.0,-1.7976931348623157e+308,712.7951646351485,-2.0,-4.432789521135443]);

("function").toLocaleUpperCase("function");

new Set();

let v53 = 1e-15;

const v56 = new Uint32Array();

new BigInt64Array();

function f61() {

    ({"length":v53,} = v56);

    let v63 = -8n;

    v63--;

    class C66 {

        static [2.220446049250313e-16];

    }

    const v67 = {};

    for (let v68 = 0; v68 < 5; v68++) {

        v68 && v68;

    }

}

f61();

f61();

%OptimizeMaglevOnNextCall(f61);

f61();