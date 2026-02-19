
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    1854508278;

    get a() {

        let v4 = this;

        v4 + v4;

        v4 *= v4;

        let v6;

        try { v6 = ("valueOf").trimLeft(); } catch (e) {}

        v6 << "valueOf";

        return v6;

    }

    [1000000000.0];

    #n(a9) {

        const v10 = this in this;

        let v11;

        try { v11 = new a9(); } catch (e) {}

        %VerifyType(this);

        try {

            ("valueOf").#n(v10, "9Wk");

        } catch(e13) {

        }

        return v11;

    }

}

try { new C3(); } catch (e) {}

const v15 = new C3();

v15[1854508278];

const v17 = new C3();

const v18 = new C3();

function f19(a20, a21, a22) {

    a20[1854508278];

    a21.name = a21;

    const v30 = {

        ...v18,

        e: "valueOf",

        get c() {

            super.c &&= 1000000000.0;

            if (a21) {

                super[this] = "9Wk";

                a21.e = C3;

            } else {

                let v25;

                try { v25 = a22(a22, this, this, this); } catch (e) {}

                const t7 = {};

                t7.g = a22;

                const v27 = {};

                v27.g = a22;

                v27.b = v25;

                const v28 = {};

                v28.g = a22;

                v28.b = v25;

                v28.f = a22;

                const v29 = {};

                v29.g = a22;

                v29.b = v25;

                v29.a = v25;

            }

            return C3;

        },

    };

    v30[1854508278] = v30;

    return v30;

}

f19.caller = f19;

const v31 = f19(v17, C3, "9Wk");

f19(v17, "9Wk", v17);

f19(v18, v31, v17);

Int8Array.prototype = Int8Array;

function f37(a38, a39, a40) {

    a40 ?? a40;

    a38.d = f37;

    const v43 = Array();

    const t72 = d8.test.FastCAPI;

    const v48 = new t72();

    v48.is_fast_c_api_object(2147483648);

    v43[104] = v43;

    try { v43.findIndex(f37); } catch (e) {}

    return a39;

}

const v51 = f37(f37, Int8Array);

%OptimizeFunctionOnNextCall(f37);

f37(v51);

function f53(a54) {

    const v55 = {};

}