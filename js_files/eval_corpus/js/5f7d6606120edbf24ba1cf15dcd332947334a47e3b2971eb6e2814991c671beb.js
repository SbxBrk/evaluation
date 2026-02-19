
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 0.006747058553866703;
FuzzerInjectionPoint(3);
    const v21 = {

        c: 0.26466734924051094,

        __proto__: f0,

        0: f0,

        268435456: f0,

        f: v1,

        toString(a5, a6) {
FuzzerInjectionPoint(10);
            let v4 = this;
FuzzerInjectionPoint(11);
            const v9 = Math.round(268435441);
FuzzerInjectionPoint(12);
            let v10 = new WebAssembly.Global({ value: "i32", mutable: true }, -34);
FuzzerInjectionPoint(13);
            ({"h":v1,} = a6);
FuzzerInjectionPoint(14);
            const v11 = 8 * f0;
FuzzerInjectionPoint(15);
            try { Math.exp(v1); } catch (e) {}
FuzzerInjectionPoint(16);
            const t6 = {};
FuzzerInjectionPoint(17);
            t6.b = v9;
FuzzerInjectionPoint(18);
            const v14 = {};
FuzzerInjectionPoint(19);
            v14.b = v9;
FuzzerInjectionPoint(20);
            v14.d = 0.26466734924051094;
FuzzerInjectionPoint(21);
            const v15 = {};
FuzzerInjectionPoint(22);
            v15.b = v9;
FuzzerInjectionPoint(23);
            v15.d = 0.26466734924051094;
FuzzerInjectionPoint(24);
            v15.g = v9;
FuzzerInjectionPoint(25);
            const v16 = {};
FuzzerInjectionPoint(26);
            v16.b = v9;
FuzzerInjectionPoint(27);
            v16.d = 0.26466734924051094;
FuzzerInjectionPoint(28);
            v16.g = v11;
FuzzerInjectionPoint(29);
            --v4;
FuzzerInjectionPoint(30);
            v1 >>> v4;
FuzzerInjectionPoint(31);
            !268435441;
FuzzerInjectionPoint(32);
            return Math.asinh(v1);
FuzzerInjectionPoint(33);
        },

        ...0.26466734924051094,

        [0.26466734924051094]: 0.26466734924051094,

        ...8,

    };
FuzzerInjectionPoint(38);
    return v21;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v22 = f0();
FuzzerInjectionPoint(41);
f0();
FuzzerInjectionPoint(42);
f0();
FuzzerInjectionPoint(43);
const v27 = new Int32Array(1000);
FuzzerInjectionPoint(44);
new Int8Array(1000);
FuzzerInjectionPoint(45);
const v33 = new Uint32Array(155);
FuzzerInjectionPoint(46);
delete Int8Array.length;
FuzzerInjectionPoint(47);
const v41 = {};
FuzzerInjectionPoint(48);
const v42 = {

    h: "POSITIVE_INFINITY",

    d: f0,

    [v27]: Int8Array,

    ...v33,

    b: v22,

};
FuzzerInjectionPoint(55);
const v45 = new Uint32Array(3127);
FuzzerInjectionPoint(56);
function f47() {
FuzzerInjectionPoint(57);
    return v45;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
[BigInt64Array,f47,...BigInt64Array] = f47();