
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        valueOf(a2) {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
new BigInt64Array(257);
FuzzerInjectionPoint(13);
new Float32Array(0);
FuzzerInjectionPoint(14);
new Int8Array(3);
FuzzerInjectionPoint(15);
function f16(a17, a18, a19) {
FuzzerInjectionPoint(16);
    return a19;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f20() {
FuzzerInjectionPoint(19);
    const v25 = {

        get d() {
FuzzerInjectionPoint(21);
            return BigInt64Array;
FuzzerInjectionPoint(22);
        },

        set h(a23) {
FuzzerInjectionPoint(24);
        },

        next() {
FuzzerInjectionPoint(26);
            return this;
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    return v25;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f20();
FuzzerInjectionPoint(32);
const v27 = f20();
FuzzerInjectionPoint(33);
f20();
FuzzerInjectionPoint(34);
function F29(a31) {
FuzzerInjectionPoint(35);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
new F29(v27);
FuzzerInjectionPoint(38);
class C33 {

}
FuzzerInjectionPoint(40);
with (/\11/msgiy) {
FuzzerInjectionPoint(41);
    for (let v35 = 0; v35 < 5; v35++) {
FuzzerInjectionPoint(42);
        try { C33["m"](); } catch (e) {}
FuzzerInjectionPoint(43);
        continue;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
}