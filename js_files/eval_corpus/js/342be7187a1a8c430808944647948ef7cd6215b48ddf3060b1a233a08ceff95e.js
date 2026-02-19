
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 127;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = new Float64Array(v0);
FuzzerInjectionPoint(4);
const v4 = [255,54063];
FuzzerInjectionPoint(5);
const t4 = v4.__proto__;
FuzzerInjectionPoint(6);
t4.__proto__ = v3;
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    class C9 extends Array {

        1073741823;

    }
FuzzerInjectionPoint(11);
    const v10 = new C9();
FuzzerInjectionPoint(12);
    v10.concat();
FuzzerInjectionPoint(13);
    return false;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v4[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(16);
const t15 = this.Intl.Locale;
FuzzerInjectionPoint(17);
new t15(v4);