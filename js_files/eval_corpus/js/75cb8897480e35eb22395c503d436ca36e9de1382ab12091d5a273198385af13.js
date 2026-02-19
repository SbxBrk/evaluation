
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    109 = NaN;

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
const v4 = new C2();
FuzzerInjectionPoint(6);
v4[109] = v4;
FuzzerInjectionPoint(7);
const v5 = new Date(NaN);
FuzzerInjectionPoint(8);
function F6(a8, a9) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    a9[30] = a9;
FuzzerInjectionPoint(11);
    this.f = a8;
FuzzerInjectionPoint(12);
    this.g = v4;
FuzzerInjectionPoint(13);
    this.h = v5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v10 = new F6(v3, C2);
FuzzerInjectionPoint(16);
const v11 = new F6(v3, v10);
FuzzerInjectionPoint(17);
new F6(v11, v4);
FuzzerInjectionPoint(18);
class C13 {

    e;

    [v3] = v10;

}
FuzzerInjectionPoint(22);
const v14 = new C13();
FuzzerInjectionPoint(23);
d8.serializer.serialize(v14);