
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(2);
const v2 = [255,54063];
FuzzerInjectionPoint(3);
const t2 = v2.__proto__;
FuzzerInjectionPoint(4);
t2.__proto__ = v1;
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    class C7 extends Array {

        1073741823;

    }
FuzzerInjectionPoint(9);
    const v8 = new C7();
FuzzerInjectionPoint(10);
    v8.concat(false, v8, v2, v1);
FuzzerInjectionPoint(11);
    return false;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v2[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(14);
const t13 = this.Intl.Locale;
FuzzerInjectionPoint(15);
new t13(v2);