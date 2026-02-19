
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 1000000000000.0;

class C3 {

    constructor(a5, a6) {

        this[7.608797280233958] = v2;

        try { a5(this, a5, a5, ...a6, a5); } catch (e) {}

        let v8 = 7.608797280233958 != a5;

        ({"c":v8,} = a6);

    }

    static f;

    8;

    static [31033];

    [7.608797280233958];

}

const v9 = new C3(C3, 7.608797280233958);

const v10 = new C3(7.608797280233958, v9);

const v11 = new C3(v10, 7.608797280233958);

class C12 {

    static g = 7.608797280233958;

    7;

    static [v11];

    static get c() {

        14559 / v2;

        Math.tanh(7.608797280233958);

        14559 % v2++;

        --C3;

        Infinity || C3;

        return v9;

    }

}

new C12();

new C12();

new C12();

const v26 = `

    function f27(a28, a29, a30) {

        /h\ud808\udf45*/mdy;

        const v32 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;

        function f33() {

            return a29;

        }

        const v34 = /W/dsgi;

        const v35 = v32.flags;

        const v36 = { __proto__: v34 };

        new Int8Array(178088607);

        const t43 = f27.constructor;

        t43(f33, v35);

        return f27;

    }

    new Worker(f27, { type: "function" });

`;

eval(v26).getMessage();