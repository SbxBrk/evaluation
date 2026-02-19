
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

let v1 = 3;

function f3() {

    return f3;

}

class C4 {

    p(a6, a7) {

    }

}

function f8() {

    const v10 = Symbol.dispose;

    const v12 = {

        [v10]() {

        },

    };

    using v13 = v12;

    delete Symbol[106];

    return C4;

}

const v16 = [268435439,268435439,v0,-2053890045,v1];

const v17 = [268435439];

const v18 = [v0,v16,-2053890045];

function f19(a20, a21, a22, a23) {

    const v44 = {

        get g() {

            if (a20) {

                super.d <<= -2053890045;

            } else {

                const v26 = {};

                function f27() {

                }

                const v28 = [162419025,-5978,-4294967296];

                class C30 {

                    static #p(a32, a33, a34) {

                    }

                    #n(a36, a37, a38, a39) {

                        const t11 = "A";

                        t11(v28);

                        f27();

                        return C30;

                    }

                }

            }

            return this;

        },

        b: v16,

        ...v17,

        h: v18,

        ...v0,

    };

    return v44;

}

f19(-2053890045, v1, v1, v0);

const v46 = f19(-2053890045, -2053890045, 268435439, v18);

f19(v46, v1, v16, v18);

class C48 {

    toString(a50, a51, a52, a53) {

        const v58 = {

            get a() {

                function f56(a57) {

                    return a57;

                }

                arguments.valueOf = f56;

                return arguments;

            },

        };

        const v59 = { ...v58 };

        try {

            super.findLastIndex(a50, v46);

        } catch(e61) {

        }

        const v75 = {

            call: f19,

            maxByteLength: 268435439,

            get f() {

                return f8;

            },

            toString(a64, a65, a66, a67) {

                function f68(a69, a70, a71, a72) {

                    const v73 = { ...this };

                }

                f68();

            },

            deleteProperty: f19,

            getOwnPropertyDescriptor: f19,

            has: f19,

            isExtensible: f19,

            setPrototypeOf: f19,

        };

        new Proxy(a52, v75);

        return v75;

    }

}

new C48();

new C48();

new C48();

const v82 = [];

function f83(a84) {

    return a84;

}

const v85 = f83();

--v1;

const v88 = new Set();

const v89 = [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];

const v90 = [-1000000.0,1.0,NaN,-1.7976931348623157e+308,1e-15,-566.6526311815971,-1000000000.0];

function F91(a93, a94) {

    if (!new.target) { throw 'must be called with new'; }

    this.b = a94;

    this.a = a94;

    this.g = a94;

}

const v95 = new F91(v90, v17);

const v96 = new F91(v88, v17);

const v97 = new F91(v96, v90);

f19(v89, v97, v90, v95);

function f99(a100, a101, a102) {

    const v107 = {

        [v85](a104, a105, a106) {

        },

        [v82]: a102,

    };

    try { v107.includes(); } catch (e) {}

    const v111 = {

        __proto__: null,

        n() {

            super.c = v90;

            return this;

        },

    };

    function F112() {

        if (!new.target) { throw 'must be called with new'; }

    }

    class C114 {

    }

    const v116 = ({})[105];

    for (let i = 0; i < 5; i++) {

        ("4294967297").endsWith(a102);

    }

    const v118 = [-20172,9223372036854775807,1338724752,1445350602,7,1073741825,255];

    const v121 = new Uint16Array(91);

    function f123(a124) {

        v121[v118] %= 9;

        for (let i = 0; i < 5; i++) {

        }

        return a124;

    }

    f123();

    f123(Uint16Array);

    class C127 extends F112 {

    }

    return v116;

}

f99();

f99();

%OptimizeFunctionOnNextCall(f99);

f99();