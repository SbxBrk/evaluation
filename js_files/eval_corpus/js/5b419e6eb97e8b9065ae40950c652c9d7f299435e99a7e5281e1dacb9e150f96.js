
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    let v9 = 0;
FuzzerInjectionPoint(8);
    do {
FuzzerInjectionPoint(9);
        try { a7(a7, 798851530); } catch (e) {}
FuzzerInjectionPoint(10);
        v9++;
FuzzerInjectionPoint(11);
    } while ((() => {
FuzzerInjectionPoint(12);
            const t0 = delete a7[v9];
FuzzerInjectionPoint(13);
            delete t0[C1];
FuzzerInjectionPoint(14);
            typeof C1 === "undefined";
FuzzerInjectionPoint(15);
            return v9 < 0;
FuzzerInjectionPoint(16);
        })())
FuzzerInjectionPoint(17);
    Array().find(f5);
FuzzerInjectionPoint(18);
    const t16 = Array();
FuzzerInjectionPoint(19);
    t16[103] = -0.0;
FuzzerInjectionPoint(20);
    return v9;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f5(f2, f5);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(24);
f5(798851530, 798851530);