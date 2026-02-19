
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = ("function").trimRight;
FuzzerInjectionPoint(3);
    try { v4(f2, v4, v4); } catch (e) {}
FuzzerInjectionPoint(4);
    const v6 = v4.name;
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = v6.charCodeAt(-2147483649n); } catch (e) {}
FuzzerInjectionPoint(7);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(8);
    0.5926063614698958 === 5.516336407823555e+307;
FuzzerInjectionPoint(9);
    0.5926063614698958 > 0.5926063614698958;
FuzzerInjectionPoint(10);
    return "function";
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);