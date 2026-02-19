
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = "symbol";
FuzzerInjectionPoint(2);
t0[1] = "normalize";
FuzzerInjectionPoint(3);
const t2 = "apply";
FuzzerInjectionPoint(4);
t2[108909.56405520835] |= 108909.56405520835;
FuzzerInjectionPoint(5);
let v4 = new WebAssembly.Memory({ initial: 1, address: 'i32' });
FuzzerInjectionPoint(6);
const v5 = ("normalize").__proto__;
FuzzerInjectionPoint(7);
v5.symbol = "symbol";
FuzzerInjectionPoint(8);
const t7 = "normalize";
FuzzerInjectionPoint(9);
t7["symbol"] = "apply";
FuzzerInjectionPoint(10);
let v6 = -506.22922475516765;
FuzzerInjectionPoint(11);
function f7(a8) {
FuzzerInjectionPoint(12);
    return { c: a8 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f7("normalize");
FuzzerInjectionPoint(15);
f7("symbol");
FuzzerInjectionPoint(16);
f7("symbol");
FuzzerInjectionPoint(17);
"normalize" != "-31267";
FuzzerInjectionPoint(18);
v6 *= 0.9799354061532936;
FuzzerInjectionPoint(19);
const v25 = [-4.0,1000000000000.0];
FuzzerInjectionPoint(20);
v25[5] = v25;
FuzzerInjectionPoint(21);
const v28 = {

    maxByteLength: 268435456,

    h: 1572798388,

    g: 108909.56405520835,

    d: f7,

    __proto__: v5,

    c: "isConcatSpreadable",

    b: Uint8ClampedArray,

    e: ArrayBuffer,

    f: v4,

};
FuzzerInjectionPoint(32);
const v30 = new ArrayBuffer(129, v28);
FuzzerInjectionPoint(33);
const v31 = new Uint8ClampedArray(v30);
FuzzerInjectionPoint(34);
v31.set(v25);