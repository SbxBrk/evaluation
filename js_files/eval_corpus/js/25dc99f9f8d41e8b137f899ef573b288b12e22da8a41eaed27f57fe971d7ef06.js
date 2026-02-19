
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function F3(a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return F3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Int16Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
        const t9 = "name";
FuzzerInjectionPoint(11);
        t9[Int16Array] **= 57;
FuzzerInjectionPoint(12);
    } catch(e12) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return 57;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f10();
FuzzerInjectionPoint(17);
f10();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(19);
f10();
FuzzerInjectionPoint(20);