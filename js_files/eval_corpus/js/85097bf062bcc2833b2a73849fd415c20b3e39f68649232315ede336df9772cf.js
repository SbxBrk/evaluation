
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}

function f4(a5, a6) {

    a6[1];

    a5[2147483647] = a5;

    a6[16];

    a6[16] = a6;

    a5[16] = a5;

    const v10 = Symbol.dispose;

    v10.description;

    Symbol.for(a5);

    const v14 = {

        [v10]() {

        },

    };

    using v15 = v14;

    const v18 = {

        set e(a17) {

        },

    };

    v18.e;

    v18.h = v18;

    function f20() {

        return v10;

    }

    class C21 extends f20 {

        #d = f20;

    }

    C21.prototype;

    C21.d = C21;

    const v23 = new C21();

    const v24 = { ...v23 };

    return 257;

}

const v25 = f4(f4, 257);

f4(C3, C3);

f4(C3, C3);

class C28 {

    constructor(a30, a31) {

        const t39 = this.e;

        t39(Int32Array, Uint8ClampedArray);

        %OptimizeFunctionOnNextCall(f4);

    }

    e = f4;

}

new C28(Int32Array, v25);

new C28(C3, Int32Array);

new C28();