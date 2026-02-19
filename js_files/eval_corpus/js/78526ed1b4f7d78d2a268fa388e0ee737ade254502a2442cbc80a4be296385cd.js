
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f2(a3, a4) {
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
    WeakMap[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(10);
    constructor().encodeURIComponent(WeakMap);
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(14);
const v15 = new Int16Array();
FuzzerInjectionPoint(15);
try { v15.slice(f2); } catch (e) {}
FuzzerInjectionPoint(16);