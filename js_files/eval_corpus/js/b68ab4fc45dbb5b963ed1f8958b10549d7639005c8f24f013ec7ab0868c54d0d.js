
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 {

    e = F0;

}
FuzzerInjectionPoint(7);
const v7 = new C6();
FuzzerInjectionPoint(8);
const v8 = v7.e;
FuzzerInjectionPoint(9);
function f10(a11, a12) {
FuzzerInjectionPoint(10);
    const v13 = a11--;
FuzzerInjectionPoint(11);
    try { JSON.parse(v13, v8); } catch (e) {}
FuzzerInjectionPoint(12);
    return JSON;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = f10(4085n);
FuzzerInjectionPoint(15);
f10(v16, v16);