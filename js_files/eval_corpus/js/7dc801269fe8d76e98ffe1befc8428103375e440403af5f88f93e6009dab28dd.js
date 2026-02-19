
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = `
FuzzerInjectionPoint(5);
        { maxByteLength: C0, ...C0 } == a3;
FuzzerInjectionPoint(6);
    `;
FuzzerInjectionPoint(7);
    eval(v4);
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f1(); } catch (e) {}