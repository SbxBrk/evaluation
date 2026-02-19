
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

}

function F4(a6, a7, a8, a9) {

    if (!new.target) { throw 'must be called with new'; }

}

const v10 = new F4();

const v11 = [F4,F4,F4,F4,F4];

class C12 {

}

function f14(a15, a16) {

    return a15;

}

class C17 {

}

function f18(a19) {

    const v20 = a19.isPrototypeOf(f18, a19, a19, a19);

    let v23 = 4;

    const v24 = v23--;

    function f25(a26, a27, a28) {

        for (let v30 = 0; v30 < 5; v30++) {

            h = v23;

        }

        v20.caller = v20;

        const v32 = Symbol.dispose;

        v32.description;

        Symbol.for(a26);

        v32.description;

        const v36 = Symbol.for(v24);

        const v39 = {

            [v32]() {

            },

            105: f14,

            get g() {

                return a26;

            },

        };

        using v40 = v39;

        const v58 = {

            [f25](a42, a43) {

            },

            [v23]: a26,

            1073741823: 1.4235232900699353e+306,

            set b(a45) {

            },

            [1172](a47) {

            },

            [9007199254740991](a49) {

            },

            set b(a51) {

            },

            8: C17,

            d: v11,

            get h() {

                return F0["clz32"](v32);

            },

            [v40]: a28,

            [f25]: v36,

            b: v10,

            [a26](a56, a57) {

            },

            ...C12,

        };

        v58[1172];

        return a19;

    }

    %OptimizeFunctionOnNextCall(f25);

    f25(f14, C12, C12);

    return f14;

}

f18(C17);

f18(f18);

for (let i65 = -6, i66 = 10; i66; i66--) {

}