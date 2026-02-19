
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static 65535;

    [-2.542852324939062] = 1e-15;

    10 = 1.7976931348623157e+308;

    static #h;

    [1.7976931348623157e+308] = -2.542852324939062;

    #p(a5) {

        Symbol.dispose;

        using v9 = {};

    }

}

const v10 = new C3();

const v11 = new C3();

const v12 = new C3();

function f13(a14, a15, a16) {

    const v27 = {

        [1.7976931348623157e+308](a18, a19, a20, a21) {

            v11.__proto__;

            new Proxy(a18, {});

            return v12;

        },

        h: v11,

        e: v11,

        d: v12,

    };

    v27[10] = v27;

    return v27;

}

f13(v12, v12, -2.542852324939062);

f13(v10, f13(v12, v11, 1e-15), -2.542852324939062);

-3.0 == -3.0;

215.08358290394244 + 215.08358290394244;

const v36 = /(?:ab)+\u{12345}+/vsy;

v36.b = v36;

const v37 = /h/mvy;

v37.b = v37;

/Fd1foo(?!bar)baz?/vg;

try { ("g").toString(); } catch (e) {}

class C42 {

}

try { new C42(); } catch (e) {}

let v44;

try { v44 = C42.call(); } catch (e) {}

v44 ?? v44;

const v46 = new C42();

const v47 = new C42();

try { v47.toString(); } catch (e) {}

Object.defineProperty(v47, "constructor", { writable: true, enumerable: true, value: f13 });

v47.constructor;

const v52 = {};

v52.g = v52;

function f53() {

    const v57 = {

        o(a55, a56) {

        },

    };

}

function f61() {

    const v63 = Symbol.dispose;

    Symbol.for(v63.description);

    const v68 = {

        [v63]() {

        },

    };

    v68.b = v68;

    using v69 = v68;

    function f71(a72, a73, a74, a75) {

        a74--;

        a72 / a72;

        a75 >>> a75;

        return a73;

    }

    const v79 = f71(-2.0, f53, 512, -7.934380451229542e+307);

    try { new v79(); } catch (e) {}

    const v81 = { a: -4294967295 };

    v81.b = v79;

    const v82 = v81.a;

    v82 != v82;

    const v84 = [536870912,4];

    v84.valueOf = f13;

    Math.log2(v84 >> 45324);

    const v89 = v81.a;

    v89 === v89;

    v89 | v89;

    v81.b = v81;

    return v68;

}

f61.d = f61;

f61();

const v94 = f61()?.__lookupGetter__;

try { new v94(-7.934380451229542e+307); } catch (e) {}

%OptimizeMaglevOnNextCall(f61);

const v97 = f61()?.__defineGetter__;

try { new v97(v46, "g"); } catch (e) {}