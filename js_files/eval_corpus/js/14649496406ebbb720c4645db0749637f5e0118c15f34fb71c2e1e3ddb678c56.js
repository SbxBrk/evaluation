
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();

const v2 = [Date,v1,v1,v1,Date];

const v3 = [v1];

const v4 = [v1,v3,v1,Date,v2];

class C5 extends Date {

    constructor(a7) {

        { maxByteLength: 257 } - Math;

        super(v3);

        const v13 = Symbol.dispose;

        const v15 = {

            value: v2,

            [v13]() {

                return this;

            },

        };

        using v16 = v15;

    }

}

function f17() {

    const v19 = Math.toString(Math, Math);

    v19 <= v19[2];

    return f17;

}

f17();

new C5(v4);

const v24 = new C5(v3);

const v25 = new C5(v4);

function F26(a28, a29, a30) {

    if (!new.target) { throw 'must be called with new'; }

    this.e = v25;

}

new F26(v3, v24, v24);

new F26(v3, v1, v24);

new F26(v4, C5, C5);

const t34 = d8.debugger.enable;

t34();