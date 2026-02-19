
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F1() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = Math.log10(4);
FuzzerInjectionPoint(7);
function f12() {
FuzzerInjectionPoint(8);
    return 45943;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v16 = Math.asinh(0.006747058553866703);
FuzzerInjectionPoint(11);
const v17 = /W/dsgi;
FuzzerInjectionPoint(12);
const v18 = { 105: v16, ...v17, __proto__: v17 };
FuzzerInjectionPoint(13);
new Int8Array(127);
FuzzerInjectionPoint(14);
class C24 extends Map {

    static {
FuzzerInjectionPoint(16);
        try { C24(); } catch (e) {}
FuzzerInjectionPoint(17);
        gc({ execution: "async", type: C24 });
FuzzerInjectionPoint(18);
    }

    [F1];

}
FuzzerInjectionPoint(21);
const v32 = new Float32Array(12);
FuzzerInjectionPoint(22);
function f33() {
FuzzerInjectionPoint(23);
    return f33;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v36 = Array(64);
FuzzerInjectionPoint(26);
new Int16Array(3486);
FuzzerInjectionPoint(27);
class C40 {

}
FuzzerInjectionPoint(29);
class C41 {

}
FuzzerInjectionPoint(31);
function f42(a43, a44, a45) {
FuzzerInjectionPoint(32);
    const v49 = {

        b: v32,

        ...v36,

        __proto__: Array,

        ...v18,

        c: 3n,

        257: C41,

        ...v36,

        [v5]: v5,

        maxByteLength: 4,

        get a() {
FuzzerInjectionPoint(43);
            [v16];
FuzzerInjectionPoint(44);
        },

        6: Map,

        1073741824: C40,

        ...a43,

    };
FuzzerInjectionPoint(49);
    return v49;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f42(f42(C40, C41, C41));