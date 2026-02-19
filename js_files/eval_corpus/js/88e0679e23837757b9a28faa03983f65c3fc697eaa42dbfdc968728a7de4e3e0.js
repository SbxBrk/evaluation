
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
const v2 = [255,54063];
FuzzerInjectionPoint(3);
const v3 = v2.__proto__;
FuzzerInjectionPoint(4);
v3.__proto__ = v1;
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    class C7 extends Array {

        constructor(a9, a10, a11) {
FuzzerInjectionPoint(8);
            super();
FuzzerInjectionPoint(9);
            super.length >>= C7;
FuzzerInjectionPoint(10);
        }

        1073741823;

    }
FuzzerInjectionPoint(13);
    const v12 = new C7(Array, Array, false);
FuzzerInjectionPoint(14);
    v12.concat(Array, v3);
FuzzerInjectionPoint(15);
    return false;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v2[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(18);
const t17 = this.Intl.Locale;
FuzzerInjectionPoint(19);
new t17(v2);