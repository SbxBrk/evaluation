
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
    try { v6 = a4.trimEnd(); } catch (e) {}
FuzzerInjectionPoint(8);
    try { v6.split(v6, f3); } catch (e) {}
FuzzerInjectionPoint(9);
    let v8;
FuzzerInjectionPoint(10);
    try { v8 = a4(); } catch (e) {}
FuzzerInjectionPoint(11);
    const v9 = v8 ?? v8;
FuzzerInjectionPoint(12);
    F0[v2] = a5;
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(16);
const v12 = [v2];
FuzzerInjectionPoint(17);
try { v12.toString(); } catch (e) {}
FuzzerInjectionPoint(18);