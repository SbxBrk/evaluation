
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(256, { maxByteLength: 65535 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
const v7 = [255,54063];
FuzzerInjectionPoint(4);
const t3 = v7.__proto__;
FuzzerInjectionPoint(5);
t3.__proto__ = v6;
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    class C12 extends Array {

        1073741823;

    }
FuzzerInjectionPoint(10);
    const v13 = new C12();
FuzzerInjectionPoint(11);
    v13.concat();
FuzzerInjectionPoint(12);
    return false;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v7[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(15);
const t14 = this.Intl.Locale;
FuzzerInjectionPoint(16);
new t14(v7);