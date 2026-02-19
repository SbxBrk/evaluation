
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(127);
FuzzerInjectionPoint(2);
const v3 = [255,54063];
FuzzerInjectionPoint(3);
const t2 = v3.__proto__;
FuzzerInjectionPoint(4);
t2.__proto__ = v2;
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    class C8 extends Array {

        1073741823;

    }
FuzzerInjectionPoint(9);
    const v9 = new C8();
FuzzerInjectionPoint(10);
    v9.concat();
FuzzerInjectionPoint(11);
    return false;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v3[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(14);
const t13 = this.Intl.Locale;
FuzzerInjectionPoint(15);
new t13(v3);