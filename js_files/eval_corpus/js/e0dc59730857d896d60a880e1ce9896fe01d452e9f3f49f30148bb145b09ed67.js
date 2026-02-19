
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1985);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(129);
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(60);
FuzzerInjectionPoint(4);
const v13 = new SharedArrayBuffer(862, { maxByteLength: 862 });
FuzzerInjectionPoint(5);
const v15 = new DataView(v13);
FuzzerInjectionPoint(6);
v15.getUint8();
FuzzerInjectionPoint(7);
class C17 extends Uint32Array {

    static valueOf(a19, a20, a21, a22) {
FuzzerInjectionPoint(9);
        return v2;
FuzzerInjectionPoint(10);
    }

    o(a24, a25) {
FuzzerInjectionPoint(12);
        super.forEach(9223372036854775807n, v7);
FuzzerInjectionPoint(13);
        v5 ?? -313.53061031628874;
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C17();
FuzzerInjectionPoint(17);
new C17();
FuzzerInjectionPoint(18);
new C17();
FuzzerInjectionPoint(19);
const v32 = [1.1602520168717228e+308,NaN,0.19221390425722107,9.297933006027621e+307,-2.2250738585072014e-308,-Infinity,1.0,-1000000000.0,1000000.0,1.7976931348623157e+308];
FuzzerInjectionPoint(20);
function f33() {
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
try { f33["codePointAt"](f33, 268435441n, 12n); } catch (e) {}
FuzzerInjectionPoint(23);
function f38(a39, a40) {
FuzzerInjectionPoint(24);
    const v41 = { h: v32 };
FuzzerInjectionPoint(25);
    return a40;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f38();
FuzzerInjectionPoint(28);
const v43 = f38(f38, f38);
FuzzerInjectionPoint(29);
class C44 {

}
FuzzerInjectionPoint(31);
const v45 = { [C44]: v43 };