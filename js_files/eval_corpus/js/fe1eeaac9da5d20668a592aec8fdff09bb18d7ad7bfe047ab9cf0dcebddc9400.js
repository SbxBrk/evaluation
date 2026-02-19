
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-12,-54485,-646522833,-2147483649,2129450216,10278,-4294967297];
FuzzerInjectionPoint(2);
const v4 = [-1742816516,-40008];
FuzzerInjectionPoint(3);
const v5 = [-12,127,-9007199254740992,1000,19700,-256,0,17757];
FuzzerInjectionPoint(4);
const v7 = new WeakMap();
FuzzerInjectionPoint(5);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
    const v12 = {

        ..."random",

        __proto__: "undefined",

        [v7]: a10,

        d: v5,

        10000: "undefined",

        0: a9,

        ...a10,

        g: a9,

        c: a10,

        e: v4,

        ...v3,

        ...v5,

        b: "toTimeString",

    };
FuzzerInjectionPoint(21);
    return v12;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f8(v5, f8(v3, "random", "toTimeString"), "toTimeString");
FuzzerInjectionPoint(24);
f8(v3, v3, "random");
FuzzerInjectionPoint(25);
new Uint8ClampedArray(1886);
FuzzerInjectionPoint(26);
for (const v23 in "toTimeString") {
FuzzerInjectionPoint(27);
    function F24(a26, a27, a28) {
FuzzerInjectionPoint(28);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
        this.h = a28;
FuzzerInjectionPoint(30);
        this.f = v23;
FuzzerInjectionPoint(31);
        this.b = 9;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    new F24("toTimeString", 9, 256);
FuzzerInjectionPoint(34);
    new F24("toTimeString", 1886, 1886);
FuzzerInjectionPoint(35);
    new F24("undefined", 256, 256);
FuzzerInjectionPoint(36);
}