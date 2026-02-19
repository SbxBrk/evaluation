
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    /((?=a){1,10}a)/msgy;
FuzzerInjectionPoint(3);
    /m(?:(?=a))a\1xGq/msg;
FuzzerInjectionPoint(4);
    const v6 = Array(512);
FuzzerInjectionPoint(5);
    v6.fill(f1);
FuzzerInjectionPoint(6);
    const v9 = ({ __proto__: v6 }).toLocaleString();
FuzzerInjectionPoint(7);
    v9.match(v9);
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f1(); } catch (e) {}
FuzzerInjectionPoint(11);
for (const v13 of "execution") {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);