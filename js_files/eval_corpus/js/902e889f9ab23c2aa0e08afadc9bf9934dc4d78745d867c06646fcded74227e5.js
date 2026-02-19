
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        a4.call();
FuzzerInjectionPoint(4);
        return a1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v8 = new Promise(f3);
FuzzerInjectionPoint(7);
    try { v8(v8, f0); } catch (e) {}
FuzzerInjectionPoint(8);
    v8.then(a1);
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0.bind();
FuzzerInjectionPoint(12);
v11(v11);
FuzzerInjectionPoint(13);