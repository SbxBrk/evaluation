
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [1935898983];
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    let v6;
FuzzerInjectionPoint(7);
    try { v6 = a4(f3, a4, v2); } catch (e) {}
FuzzerInjectionPoint(8);
    v6 ?? v6;
FuzzerInjectionPoint(9);
    F0[v2] = a5;
FuzzerInjectionPoint(10);
    return f3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(13);
const v10 = [v2];
FuzzerInjectionPoint(14);
try { v10.toString(); } catch (e) {}
FuzzerInjectionPoint(15);