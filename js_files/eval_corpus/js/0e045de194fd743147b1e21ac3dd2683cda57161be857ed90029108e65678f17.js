
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function F2() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    return v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(9);
    const t8 = a8 ?? a7;
FuzzerInjectionPoint(10);
    new t8(-9.987348394434265e+307, v1, F2);
FuzzerInjectionPoint(11);
    const v15 = [-58621,-58621,-58621];
FuzzerInjectionPoint(12);
    const v18 = new Proxy(v15, {});
FuzzerInjectionPoint(13);
    class C19 {

        constructor(a21, a22, a23) {
FuzzerInjectionPoint(15);
            v18[a22];
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    const v25 = new C19(-58621, 6);
FuzzerInjectionPoint(19);
    const t18 = v25.constructor;
FuzzerInjectionPoint(20);
    const v27 = new t18();
FuzzerInjectionPoint(21);
    const t20 = v27.constructor;
FuzzerInjectionPoint(22);
    new t20(25813, 442.97492395361564);
FuzzerInjectionPoint(23);
    return -58621;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f5(F2, F2, f5);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(27);
f5(f4, f4);