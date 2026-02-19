
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function F2() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = [1935898983];
FuzzerInjectionPoint(7);
function f5(a6, a7) {
FuzzerInjectionPoint(8);
    ({"b":a7,"length":C1,} = 65537n);
FuzzerInjectionPoint(9);
    let v8;
FuzzerInjectionPoint(10);
    try { v8 = a6(); } catch (e) {}
FuzzerInjectionPoint(11);
    F2[v4] = a7;
FuzzerInjectionPoint(12);
    return v8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(15);
const v11 = [v4];
FuzzerInjectionPoint(16);
try { v11.toString(); } catch (e) {}