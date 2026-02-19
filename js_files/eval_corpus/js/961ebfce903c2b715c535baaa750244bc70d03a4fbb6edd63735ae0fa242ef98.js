
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(17601);
FuzzerInjectionPoint(2);
v3[15444] = null;
FuzzerInjectionPoint(3);
const v4 = [-322175176,631757995,-2,-4294967296,-4294967297,9007199254740992];
FuzzerInjectionPoint(4);
const v6 = Symbol.search;
FuzzerInjectionPoint(5);
const v11 = new Int16Array(Reflect, Reflect.apply(v4.pop, v6, v3));
FuzzerInjectionPoint(6);
const v12 = [255,54063];
FuzzerInjectionPoint(7);
const t6 = v12.__proto__;
FuzzerInjectionPoint(8);
t6.__proto__ = v11;
FuzzerInjectionPoint(9);
function f14() {
FuzzerInjectionPoint(10);
    class C16 extends Array {

        1073741823;

    }
FuzzerInjectionPoint(13);
    const v17 = new C16();
FuzzerInjectionPoint(14);
    v17.concat(Symbol, C16, v17, null, v17);
FuzzerInjectionPoint(15);
    return false;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v12[Symbol.toPrimitive] = f14;
FuzzerInjectionPoint(18);
const t17 = this.Intl.Locale;
FuzzerInjectionPoint(19);
new t17(v12);