
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    109 = NaN;

}
FuzzerInjectionPoint(4);
const v2 = new C1();
FuzzerInjectionPoint(5);
const v3 = new C1();
FuzzerInjectionPoint(6);
v3[109] = v3;
FuzzerInjectionPoint(7);
const v4 = new C1();
FuzzerInjectionPoint(8);
function F5(a7, a8) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    a8[30] = a8;
FuzzerInjectionPoint(11);
    this.f = a7;
FuzzerInjectionPoint(12);
    this.g = v3;
FuzzerInjectionPoint(13);
    this.h = v4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v9 = new F5(v2, C1);
FuzzerInjectionPoint(16);
new F5(v2, v9);
FuzzerInjectionPoint(17);
new F5(v4, v3);
FuzzerInjectionPoint(18);
class C12 {

    e;

    [v2] = v9;

}
FuzzerInjectionPoint(22);
const v13 = new C12();
FuzzerInjectionPoint(23);
d8.serializer.serialize(v13);