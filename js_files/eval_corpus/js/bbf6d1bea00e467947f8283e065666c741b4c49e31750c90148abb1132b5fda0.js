
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([]).forEach;
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    -Int8Array.length;
FuzzerInjectionPoint(6);
    arguments[0];
FuzzerInjectionPoint(7);
    function* f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(8);
        yield* Int8Array;
FuzzerInjectionPoint(9);
        return arguments;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v15 = f10?.constructor;
FuzzerInjectionPoint(12);
    try { new v15(C2); } catch (e) {}
FuzzerInjectionPoint(13);
    const v17 = f10();
FuzzerInjectionPoint(14);
    try { v17.some(v1); } catch (e) {}
FuzzerInjectionPoint(15);
    const v19 = {};
FuzzerInjectionPoint(16);
    const v20 = {};
FuzzerInjectionPoint(17);
    const v21 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(18);
    try { v21.join(); } catch (e) {}
FuzzerInjectionPoint(19);
    const v23 = v21.fill;
FuzzerInjectionPoint(20);
    v23.length = v23;
FuzzerInjectionPoint(21);
    v23.apply(v23);
FuzzerInjectionPoint(22);
    return f3;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f3(C2);
FuzzerInjectionPoint(25);
f3();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(27);
f3(v1);