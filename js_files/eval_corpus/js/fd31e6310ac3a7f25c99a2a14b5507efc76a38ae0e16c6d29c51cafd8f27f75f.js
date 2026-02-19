
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float64Array(127);
FuzzerInjectionPoint(2);
const v4 = [255,54063];
FuzzerInjectionPoint(3);
const t2 = v4.__proto__;
FuzzerInjectionPoint(4);
t2.__proto__ = v3;
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    class C9 extends Array {

        1073741823;

        1323 = v4;

        1073741824 = undefined;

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