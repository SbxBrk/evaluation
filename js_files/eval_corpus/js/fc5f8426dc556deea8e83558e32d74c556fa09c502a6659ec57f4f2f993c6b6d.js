
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /p(\2)(\1)+/ugi;
FuzzerInjectionPoint(2);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v9 = new Date();
FuzzerInjectionPoint(5);
    v9.toLocaleDateString(a7);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = new F3();
FuzzerInjectionPoint(8);
const t7 = v11.constructor;
FuzzerInjectionPoint(9);
new t7("function", v1, "Hr");
FuzzerInjectionPoint(10);