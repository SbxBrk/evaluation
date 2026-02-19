
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {

    const v8 = {

        set a(a7) {
FuzzerInjectionPoint(4);
        },

        ...-2147483647,

        d: a5,

        ...a5,

    };

    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v9 = f3(-837982577, -837982577);

v9.d = v9;

f3(-837982577, 24752);
FuzzerInjectionPoint(14);
9 + 9;
FuzzerInjectionPoint(15);
const v15 = /q(?:ab){4,7}/dvgy;
FuzzerInjectionPoint(16);
const v16 = /i(x)(x)(x)(x)(x)(x)(x)(x)(x)(x)\11/dsgi;
FuzzerInjectionPoint(17);
const v17 = /O/mdvg;

function F18(a20, a21) {

    if (!new.target) { throw 'must be called with new'; }

    a20.dotAll = a20;

    const v22 = this.constructor;

    try { new v22(this, this); } catch (e) {}

    try { a21.toString(); } catch (e) {}

    this.g = a20;

}

const v25 = new F18(v16, v17);

const v26 = new F18(24752, v17);

function f27(a28, a29, a30, a31) {

    class C32 {

    }

    const v33 = [Infinity,2.7332483312086726,8.368747529709364e+307];

    for (let v34 = 0; v34 < 5; v34++) {

        delete v33[v34];

        v33[C32] = C32;

    }
FuzzerInjectionPoint(36);
    const v52 = {

        m(a37, a38, a39, a40) {

            v15 ^ a37;
FuzzerInjectionPoint(39);
            F18(a31, a28);

            let v43 = 0;

            v43 < 10;
FuzzerInjectionPoint(42);
            a29 * a29;

            -(-8);
FuzzerInjectionPoint(44);
            Math.fround();
FuzzerInjectionPoint(45);
            v43++;

            return v17;
FuzzerInjectionPoint(47);
        },

        b: v15,

        264253359: v25,

        h: F18,

        ...a28,

    };
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
f27(v26, F18, v26, v16);
FuzzerInjectionPoint(55);
f27(v25, f27(v25, v26, v25), v26, v17);
FuzzerInjectionPoint(56);
function f57(a58, a59, a60) {
FuzzerInjectionPoint(57);
    const v61 = {};
FuzzerInjectionPoint(58);
    return f57;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
([-4.783644909727003,f57])[1];