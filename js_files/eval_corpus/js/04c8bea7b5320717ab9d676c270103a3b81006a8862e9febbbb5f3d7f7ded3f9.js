
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f3(10491, 10);
FuzzerInjectionPoint(5);
function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v14 = this.constructor;
FuzzerInjectionPoint(8);
    try { new v14(v7, v7, a10, a12); } catch (e) {}
FuzzerInjectionPoint(9);
    F8[10491] = a10;
FuzzerInjectionPoint(10);
    a12 >>> a12;
FuzzerInjectionPoint(11);
    a13[10491] = a13;
FuzzerInjectionPoint(12);
    this.g = a11;

    this.f = a12;

    this.e = a13;

}
FuzzerInjectionPoint(16);
const v17 = new F8(f3, 5, 5, f3);

v17.f = v17;

const v18 = new F8(f3, 10491, 10, f3);

v18.e = v18;
FuzzerInjectionPoint(20);
new F8(f3, 5, 5, F8);

class C20 {

}
FuzzerInjectionPoint(23);
C20.name;