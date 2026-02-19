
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
    const v6 = a4.trimRight;
FuzzerInjectionPoint(7);
    try { new v6(); } catch (e) {}
FuzzerInjectionPoint(8);
    const v8 = /(?:a+)+(?:foo)*/uds;
FuzzerInjectionPoint(9);
    v8.lastIndex = v8;
FuzzerInjectionPoint(10);
    F0[v2] = a5;
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(14);
const v11 = [v2];
FuzzerInjectionPoint(15);
try { v11.toString(); } catch (e) {}
FuzzerInjectionPoint(16);