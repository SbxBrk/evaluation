
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static #d = 255n;

}

new C2();

class C4 extends C2 {

    static p(a6, a7) {

    }

    #m(a9, a10, a11, a12) {

    }

    set a(a14) {

        Reflect.construct();

    }

    static 5 = C2;

}

new C4();

new C4();

const v20 = [8,1024,23499,268435441,268435439,54851];

class C23 {

    static #d = 268435441n;

    static 536870889 = C4;

}

new C23();

new Float64Array(64);

function f31(a32, a33, a34) {

    function f36(a37) {

    }

    this.onmessage = f36;

}

const v40 = [823055.3226293325,C2,,];

new Worker(f31, { arguments: v40, type: "function" });

const v43 = [];

for (let v44 = 0; v44 < 100; v44++) {

    const v50 = {

        p(a48, a49) {

        },

        __proto__: v43,

    };

    v50.valueOf(v50, v20, 64, v50, v50).entries();

}

const v53 = [268435441,2147483647,-1268653617];

[v53,v53,v53];

class C56 {

}

new C56();