
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
const v2 = [255,54063];
FuzzerInjectionPoint(3);
const t2 = v2.__proto__;
FuzzerInjectionPoint(4);
t2.__proto__ = v1;
FuzzerInjectionPoint(5);
const v4 = [v2,v2,v2];
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    class C8 extends Array {

        1073741823;

    }
FuzzerInjectionPoint(10);
    const v9 = new C8();
FuzzerInjectionPoint(11);
    v9.concat();
FuzzerInjectionPoint(12);
    return false;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(15);
const t14 = this.Intl.Locale;
FuzzerInjectionPoint(16);
new t14(v4);